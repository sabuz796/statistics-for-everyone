// Turns statistics-for-everyone.md into one MDX lesson per topic in src/content/lessons.
// Run: node scripts/build-lessons.mjs   (the guide stays the single source of truth)
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parts, lessons, upcoming } from './lesson-map.mjs';
import { diagrams } from './diagrams.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, 'statistics-for-everyone.md'), 'utf8').split('\n');
const outDir = join(root, 'src/content/lessons');

// ---------- 1. find every ## and ### heading outside code fences ----------
const heads = [];
let fence = false;
src.forEach((line, i) => {
  if (/^\s*```/.test(line)) fence = !fence;
  if (fence) return;
  const m = /^(#{2,3}) (.*)$/.exec(line);
  if (m) heads.push({ level: m[1].length, text: m[2].trim(), line: i });
});

const EMOJI = /(\p{Extended_Pictographic}|\p{Regional_Indicator})(️|‍(\p{Extended_Pictographic})️?)*/gu;
const norm = (s) => s.replace(EMOJI, '').replace(/️/g, '').replace(/\s+/g, ' ').trim();

// a section runs from its heading to the next heading of the same or higher level
function sectionEnd(h) {
  const idx = heads.indexOf(h);
  for (let j = idx + 1; j < heads.length; j++) if (heads[j].level <= h.level) return heads[j].line;
  return src.length;
}

function partRange(part) {
  if (!part.heading && part.id !== 'start') return null;
  const key = part.id === 'start' ? 'Before We Start' : part.heading;
  const h = heads.find((x) => x.level === 2 && norm(x.text).startsWith(key));
  if (!h) throw new Error(`part heading not found: ${key}`);
  return { start: h.line, end: sectionEnd(h), head: h };
}

function matches(text, key) {
  const t = norm(text);
  const k = norm(key);
  if (/^\d+\.\d+$/.test(k)) return t.startsWith(k + ' ');
  return t.startsWith(k);
}

// ---------- 2. the transform from guide markdown to MDX ----------
let diagramIndex = 0;
const diagramAt = new Map(); // source line of a mermaid fence -> diagram index
src.forEach((line, i) => {
  if (/^```mermaid/.test(line)) diagramAt.set(i, diagramIndex++);
});

function escapeText(s) {
  // escape MDX specials outside inline code and inline/display math
  const out = [];
  const re = /(`+)([\s\S]*?)\1|\$\$[\s\S]*?\$\$|\$(?!\s)[^$\n]*?[^\s\\]\$|\$[^$\s]\$/g;
  let last = 0;
  let m;
  while ((m = re.exec(s))) {
    out.push(esc(s.slice(last, m.index)), m[0]);
    last = m.index + m[0].length;
  }
  out.push(esc(s.slice(last)));
  return out.join('');
}
function esc(t) {
  return t.replace(/[{}]/g, (c) => '\\' + c).replace(/<(?!\/?(details|summary)\b)/g, '&lt;');
}

function cleanEmoji(line) {
  return line
    .replace(/✅/g, 'Yes')
    .replace(/❌/g, 'No')
    .replace(/(\d)\s*⭐/g, '$1 stars')
    .replace(new RegExp(`(?:${EMOJI.source}) ?`, 'gu'), '')
    .replace(/\uFE0F/g, '')
    .replace(/\s+$/, '');
}

function transform(startLine, endLine, { demote, playground, skipHeadingLine }) {
  const out = [];
  let inCode = false;
  let inMath = false;
  let playgroundPlaced = !playground;
  let exampleLevel = 0; // heading level of the real-life example we are inside
  for (let i = startLine; i < endLine; i++) {
    let line = src[i];
    if (i === skipHeadingLine) continue;
    // mermaid -> component
    if (diagramAt.has(i)) {
      const d = diagrams[diagramAt.get(i)];
      while (!/^```\s*$/.test(src[++i]));
      out.push('', d.mdx.trim(), '');
      continue;
    }
    if (/^\s*```/.test(line)) {
      inCode = !inCode;
      out.push(line);
      continue;
    }
    if (inCode) {
      out.push(line);
      continue;
    }
    if (/^\s*\$\$\s*$/.test(line)) {
      inMath = !inMath;
      out.push(line);
      continue;
    }
    if (inMath) {
      out.push(line);
      continue;
    }
    const h = /^(#{2,4}) (.*)$/.exec(line);
    if (h) {
      const level = Math.max(2, h[1].length - demote);
      const text = norm(h[2]);
      // place the playground before the first heading that follows the real-life example
      if (!playgroundPlaced && exampleLevel && level <= exampleLevel) {
        out.push(playgroundTag(playground), '');
        playgroundPlaced = true;
      }
      if (/real[- ]life example|real-world example/i.test(text) && !exampleLevel) exampleLevel = level;
      out.push(`${'#'.repeat(level)} ${escapeText(text)}`);
      continue;
    }
    if (/^---\s*$/.test(line)) continue; // section rules: the layout spaces sections itself
    // details blocks: make sure markdown inside them parses
    if (/^<details>/.test(line)) {
      out.push('<details>');
      continue;
    }
    const sm = /^<summary>(.*)<\/summary>$/.exec(line);
    if (sm) {
      out.push(`<summary>${escapeText(norm(sm[1]))}</summary>`, '');
      continue;
    }
    if (/^<\/details>/.test(line)) {
      out.push('', '</details>');
      continue;
    }
    // figures live in /public/figures
    line = line.replace(/\]\(figures\//g, '](/figures/');
    out.push(escapeText(cleanEmoji(line)));
  }
  if (!playgroundPlaced) {
    // no real-life example heading: put it after the first section
    const firstH2 = out.findIndex((l, idx) => idx > 0 && /^## /.test(l));
    const at = firstH2 > 0 ? firstH2 : out.length;
    out.splice(at, 0, playgroundTag(playground), '');
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function playgroundTag(name) {
  return `<Playground_${name} client:visible />`;
}

// ---------- 3. assemble each lesson ----------
const words = (s) => s.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;

function firstSentence(body) {
  const para = body
    .split('\n\n')
    .map((p) => p.trim())
    .find((p) => p && !/^[#<|>!`-]|^\d+\.|^\$\$|^import /.test(p));
  if (!para) return '';
  const plain = para.replace(/\*\*|\*|`|\\/g, '').replace(/\[(.*?)\]\(.*?\)/g, '$1').replace(/\$[^$]*\$/g, '').replace(/\s+/g, ' ');
  const m = /^(.+?[.!?])(\s|$)/.exec(plain);
  return (m ? m[1] : plain).slice(0, 180);
}

const ranges = Object.fromEntries(parts.map((p) => [p.id, partRange(p)]));
let order = 0;
const summary = [];
const catalogLessons = [];
const files = []; // written only once every lesson has been built, so a failed run deletes nothing

for (const lesson of lessons) {
  order++;
  const range = ranges[lesson.part];
  const pieces = [];
  for (const key of lesson.from) {
    let h;
    if (key.startsWith('§')) h = heads.find((x) => x.level === 2 && matches(x.text, key.slice(1)));
    else h = heads.find((x) => x.level === 3 && x.line > range.start && x.line < range.end && matches(x.text, key));
    if (!h) throw new Error(`${lesson.slug}: heading not found for "${key}"`);
    pieces.push(h);
  }
  const single = pieces.length === 1;
  const bodies = pieces.map((h, idx) => {
    const end = sectionEnd(h);
    if (single) {
      // the lesson title replaces the guide heading; #### becomes ##
      return transform(h.line, end, { demote: 2, playground: lesson.playground, skipHeadingLine: h.line });
    }
    // several guide sections: each ### becomes a ##, its #### a ###
    return transform(h.line, end, { demote: 1, playground: idx === 0 ? lesson.playground : null });
  });
  let body = bodies.join('\n');

  // the part's own intro (italic scene + "By the end of this part") opens its first lesson
  const isFirstOfPart = lessons.find((l) => l.part === lesson.part) === lesson;
  let intro = '';
  if (isFirstOfPart && range && lesson.part !== 'start') {
    const firstSub = heads.find((x) => x.level === 3 && x.line > range.start);
    if (firstSub && firstSub.line > range.start + 1) {
      intro = transform(range.start + 1, firstSub.line, { demote: 0, playground: null }).trim();
    }
  }

  const imports = [];
  if (lesson.playground) imports.push(`import Playground_${lesson.playground} from '../../components/playgrounds/${lesson.playground}.tsx';`);
  for (const comp of ['Flow', 'Tree', 'DecisionTree']) {
    if (new RegExp(`<${comp}[ \\n]`).test(body) || new RegExp(`<${comp}[ \\n]`).test(intro)) {
      const path = comp === 'DecisionTree' ? '../../components/diagrams/DecisionTree.tsx' : `../../components/diagrams/${comp}.astro`;
      imports.push(`import ${comp} from '${path}';`);
    }
  }

  const full = (intro ? intro + '\n\n' : '') + body;
  const minutes = Math.max(3, Math.round(words(full) / 130) + (lesson.playground ? 3 : 0) + (lesson.review ? 3 : 0));
  const fm = {
    title: lesson.title,
    part: lesson.part,
    order,
    number: lesson.n ?? null,
    difficulty: lesson.difficulty,
    minutes,
    playground: lesson.playground ?? null,
    kind: lesson.review ? 'review' : lesson.reference ? 'reference' : 'lesson',
    sourceHeading: pieces.map((h) => norm(h.text)).join(' / '),
    excerpt: firstSentence(body),
  };
  const yaml = Object.entries(fm)
    .map(([k, v]) => `${k}: ${v === null ? 'null' : typeof v === 'string' ? JSON.stringify(v) : v}`)
    .join('\n');
  const file = `---\n${yaml}\n---\n${imports.length ? '\n' + imports.join('\n') + '\n' : ''}\n${full}`;
  files.push([join(outDir, `${lesson.slug}.mdx`), file]);
  catalogLessons.push({ slug: lesson.slug, title: lesson.title, part: lesson.part, number: fm.number, kind: fm.kind, difficulty: fm.difficulty, minutes, playground: fm.playground });
  summary.push(`${String(order).padStart(2)} ${lesson.slug.padEnd(28)} ${String(minutes).padStart(3)} min  ${lesson.playground ?? ''}`);
}

if (diagramIndex !== diagrams.length) throw new Error(`guide has ${diagramIndex} diagrams, diagrams.mjs has ${diagrams.length}`);

// every check passed: replace the old lessons
if (existsSync(outDir)) rmSync(outDir, { recursive: true });
mkdirSync(outDir, { recursive: true });
for (const [path, text] of files) writeFileSync(path, text);

// a small index every island can import (badges, next lesson, the library)
mkdirSync(join(root, 'src/data'), { recursive: true });
writeFileSync(
  join(root, 'src/data/catalog.json'),
  JSON.stringify({ parts: parts.map(({ id, number, title, short, blurb }) => ({ id, number, title, short, blurb })), lessons: catalogLessons, upcoming }, null, 1),
);

console.log(summary.join('\n'));
console.log(`\n${lessons.length} lessons written to src/content/lessons`);
