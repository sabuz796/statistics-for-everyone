/* Basic Statistics: the home page, set as a notebook's contents. Loaded last: it starts the layer. */
(() => {
  const SB = window.SB, h = SB.h;
  const NO = { 'getting-started': '00', appendices: 'A-E', closing: 'End' };
  const numberOf = (p) => NO[p.slug] || (/^Part (\d)/.exec(p.kicker) || [])[1] && 'P' + /^Part (\d)/.exec(p.kicker)[1] || '';
  const FORMULAS = [
    ['Mean', 'x̄ = (1/n) Σ xᵢ', 'Add everything, divide by how many.', 'part-01-descriptive', 'Part 1'],
    ['Sample variance', 's² = Σ (xᵢ − x̄)² / (n − 1)', 'Average squared distance from the mean.', 'part-01-descriptive', 'Part 1'],
    ['z-score', 'z = (x − x̄) / s', 'How many SDs a point sits from the mean.', 'part-01-descriptive', 'Part 1'],
    ["Bayes' theorem", 'P(A|B) = P(B|A) P(A) / P(B)', 'Update a belief with evidence.', 'part-02-probability', 'Part 2'],
    ['Standard error', 'SE = s / √n', 'How much a sample mean wobbles.', 'part-04-sampling', 'Part 4'],
    ['CI for a mean', 'x̄ ± t* s / √n', 'A range of plausible values for μ.', 'part-04-sampling', 'Part 4'],
  ];
  const REVISE = [
    ['Mixed revision quiz', 'Ten questions drawn from every part', SB.url('practice')],
    ['Glossary flashcards', 'Every term from Appendix D', SB.url('practice', 'glossary-flashcards')],
    ['Formula sheet', 'Appendix A, everything in one place', SB.url('appendices', 'appendix-a-formula-sheet')],
    ['Which test?', 'The decision tree in Appendix B', SB.url('appendices', 'b3-which-test-the-decision-tree')],
    ['Top 20 mistakes', 'Print it and keep it near you', SB.url('appendices', 'appendix-e-top-20-statistical-mistakes-in-data-science')],
  ];

  /* one sample question, answered in place */
  function sample() {
    const [q, opts, a, why] = (SB.quizzes['part-01-descriptive'] || [])[0] || [];
    if (!q) return null;
    const box = h('div', { class: 'sb-quiz' });
    box.append(h('div', { class: 'sb-quiz__head' }, '<span class="sb-quiz__count">Part 1, question 1</span>'));
    box.append(h('p', { class: 'sb-quiz__q', id: 'sb-sample-q' }, SB.esc(q)));
    const list = h('div', { class: 'sb-quiz__opts', role: 'group', 'aria-labelledby': 'sb-sample-q' });
    const fb = h('div', { 'aria-live': 'polite' });
    opts.forEach((o, k) => {
      const b = h('button', { type: 'button', class: 'sb-opt' }, `<span class="sb-opt__key">${'ABCD'[k]}</span><span>${SB.esc(o)}</span>`);
      b.addEventListener('click', () => {
        [...list.children].forEach((x, m) => { x.disabled = true; x.classList.add(m === a ? 'is-right' : m === k ? 'is-wrong' : 'is-dim'); });
        fb.innerHTML = `<div class="sb-quiz__fb ${k === a ? 'is-right' : 'is-wrong'}"><b>${k === a ? 'Right.' : 'Not quite. The answer is ' + 'ABCD'[a] + '.'}</b>${SB.esc(why)}</div>`;
      });
      list.append(b);
    });
    box.append(list, fb, h('div', { class: 'sb-quiz__nav' }));
    return box;
  }

  SB.dashboard = (root) => {
    const mount = root.querySelector('#sb-dashboard');
    if (!mount) return;
    root.classList.add('sb-dash');
    const st = SB.state();
    const learn = SB.PAGES;
    const last = st.last && SB.page(st.last.slug) ? SB.page(st.last.slug) : null;
    const next = last || learn.find((p) => SB.pagePct(p.slug) < 1) || learn[0];
    const contHref = last ? SB.url(last.slug, st.last.id) : SB.url(learn[0].slug);
    const done = learn.filter((p) => SB.pagePct(p.slug) >= 1).length;

    /* hero: the promise and one way in */
    const hero = h('section', { class: 'sb-home-hero sb-grid' });
    const text = h('div', { class: 'sb-home-hero__text' });
    const h1 = root.querySelector('h1'), lead = root.querySelector('#sb-lead');
    if (h1) text.append(h1);
    if (lead) text.append(lead);
    const acts = h('div', { class: 'sb-hero__meta' });
    acts.append(h('a', { class: 'sb-btn sb-btn--primary', href: contHref }, last ? `Continue ${/^Part/.test(last.kicker) ? last.kicker : last.title}` : 'Start reading'));
    acts.append(h('a', { class: 'sb-btn', href: SB.url('practice') }, 'Practice and revision'));
    text.append(acts); hero.append(text);

    /* the contents, annotated in pen */
    const idx = h('section', { class: 'sb-index', 'aria-labelledby': 'sb-contents-h' });
    idx.append(h('div', { class: 'sb-sechead sb-grid' }, '<h2 id="sb-contents-h">The course, in reading order</h2><p>Read Parts 1 and 2 first. Everything else builds on them.</p>'));
    const ol = h('ol', { class: 'sb-index__list' });
    learn.forEach((p) => {
      const v = SB.pagePct(p.slug), q = st.quiz[p.slug];
      let pen = '';
      if (v >= 1) pen = `${SB.icon('tick')}<small>read${q ? `, quiz ${q.best} of ${q.total}` : ''}</small>`;
      else if (p.slug === next.slug) pen = `<span class="sb-hand">${last ? 'you are here' : 'start here'}</span>`;
      else if (v > 0) pen = `<small>${Math.round(v * 100)}% read</small>`;
      ol.append(h('li', { class: p.slug === next.slug && v < 1 ? 'is-next' : '' },
        `<a href="${SB.url(p.slug)}"><span class="no">${numberOf(p)}</span><b>${p.title}</b><span class="what">${p.desc}</span><span class="pen">${pen}</span></a>`));
    });
    idx.append(ol, h('div', { class: 'sb-index__foot' }, `<span>${done ? `${done} of ${learn.length} read. ` : ''}Your progress stays in this browser.</span><span>51 Python examples, all run in CI</span>`));

    /* try a question */
    const trial = h('section', { class: 'sb-trial sb-grid', 'aria-labelledby': 'sb-trial-h' });
    trial.append(h('div', { class: 'sb-trial__text' }, '<h2 id="sb-trial-h">Every part ends with five questions</h2><p>Pick an answer and the reason shows at once, right or wrong.</p><p class="sb-hand">This one is from Part 1. Try it.</p>'));
    const s = sample(); if (s) trial.append(s);

    /* the six formulas */
    const fx = h('section', { class: 'sb-formulas', 'aria-labelledby': 'sb-fx-h' });
    fx.append(h('div', { class: 'sb-sechead sb-grid' }, '<h2 id="sb-fx-h">Six formulas you will use most</h2><p>Each one links to the part that explains it.</p>'));
    fx.append(h('table', { class: 'sb-ftable' }, `<thead><tr><th scope="col">Name</th><th scope="col">Formula</th><th scope="col">In words</th><th scope="col">Explained in</th></tr></thead><tbody>${FORMULAS.map(([n, f, w, slug, part]) => `<tr><td>${n}</td><td class="sb-mono">${f}</td><td>${w}</td><td><a href="${SB.url(slug)}">${part}</a></td></tr>`).join('')}</tbody>`));

    /* revision, on the ink band */
    const band = h('section', { class: 'sb-band', 'aria-labelledby': 'sb-rev-h' });
    const bandIn = h('div', { class: 'sb-grid' });
    bandIn.append(h('div', { class: 'sb-band__head' }, '<h2 id="sb-rev-h">Revise once a part is done</h2><p>Short sessions, spaced out, beat one long one.</p>'));
    bandIn.append(h('ul', {}, REVISE.map(([a, b, href]) => `<li><a href="${href}"><b>${a}</b><span>${b}</span></a></li>`).join('')));
    band.append(bandIn);

    mount.append(hero, idx, trial, fx, band);

    /* the about section stays; the reset joins it */
    const about = root.querySelector('.sb-about');
    const reset = h('button', { type: 'button', class: 'sb-btn sb-btn--ghost' }, 'Reset my progress');
    reset.addEventListener('click', () => { if (confirm('Clear your reading progress, quiz scores and practice marks in this browser?')) { SB.reset(); location.reload(); } });
    const privacy = h('p', { class: 'sb-dprivacy' }, 'Progress is stored only in this browser. No account, no tracking.');
    privacy.append(reset);
    (about || mount).append(privacy);
    root.querySelectorAll('.sb-nojs').forEach((e) => e.remove());
  };

  SB.start();
})();
