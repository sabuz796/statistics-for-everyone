// Learner progress, kept in this browser only. Nothing here is ever sent anywhere.
import { useSyncExternalStore } from 'react';
import catalog from '../data/catalog.json' with { type: 'json' };

export type LessonRecord = {
  status: 'started' | 'completed';
  startedAt: string;
  completedAt?: string;
  quiz?: { correct: number; total: number; best: number; attempts: number; at: string };
  explored?: boolean;
};
export type DayRecord = { xp: number; lessons: number; answered: number; correct: number };
export type Prefs = { dailyGoal: number };
export type ProgressState = {
  version: 1;
  createdAt: string;
  xp: number;
  lessons: Record<string, LessonRecord>;
  days: Record<string, DayRecord>;
  badges: Record<string, string>;
  prefs: Prefs;
  lastLesson?: string;
};

export const XP = { lesson: 20, correctAnswer: 5, playground: 5 } as const;
export const GOALS = [20, 40, 60] as const;
export const LEVELS = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' } as const;

const KEY = 'sfe:progress:v1';
const empty = (): ProgressState => ({
  version: 1,
  createdAt: new Date().toISOString(),
  xp: 0,
  lessons: {},
  days: {},
  badges: {},
  prefs: { dailyGoal: 40 },
});
const SERVER_STATE: ProgressState = { ...empty(), createdAt: '' };

// ---------- reading saved data: localStorage and imported files are both untrusted ----------
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0);
const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const date = (v: unknown) => (typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? v : undefined);
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

/** Rebuilds a progress state from unknown JSON, keeping only well-formed parts. Null if it is not ours at all. */
export function clean(raw: unknown): ProgressState | null {
  const r = obj(raw);
  if (r.version !== 1 || !raw || typeof r.lessons !== 'object') return null;
  const base = empty();
  const lessons: Record<string, LessonRecord> = {};
  for (const [slug, v] of Object.entries(obj(r.lessons))) {
    const l = obj(v);
    if (l.status !== 'started' && l.status !== 'completed') continue;
    const rec: LessonRecord = { status: l.status, startedAt: date(l.startedAt) ?? base.createdAt };
    if (date(l.completedAt)) rec.completedAt = date(l.completedAt);
    if (l.explored === true) rec.explored = true;
    const q = obj(l.quiz);
    const at = date(q.at);
    if (at && num(q.total) > 0) rec.quiz = { correct: num(q.correct), total: num(q.total), best: num(q.best), attempts: num(q.attempts), at };
    lessons[slug] = rec;
  }
  const days: Record<string, DayRecord> = {};
  for (const [k, v] of Object.entries(obj(r.days))) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) continue;
    const d = obj(v);
    days[k] = { xp: num(d.xp), lessons: num(d.lessons), answered: num(d.answered), correct: num(d.correct) };
  }
  const badges: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj(r.badges))) if (date(v)) badges[k] = v as string;
  const goal = num(obj(r.prefs).dailyGoal);
  return {
    version: 1,
    createdAt: date(r.createdAt) ?? base.createdAt,
    xp: num(r.xp),
    lessons,
    days,
    badges,
    prefs: { dailyGoal: (GOALS as readonly number[]).includes(goal) ? goal : base.prefs.dailyGoal },
    ...(str(r.lastLesson) ? { lastLesson: str(r.lastLesson) } : {}),
  };
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    return (raw && clean(JSON.parse(raw))) || empty();
  } catch {
    return empty();
  }
}
function save(s: ProgressState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage full or blocked: progress lives for this visit only */
  }
}

// ---------- the store ----------
let state: ProgressState | null = null;
const listeners = new Set<() => void>();

function current(): ProgressState {
  if (state) return state;
  state = typeof window === 'undefined' ? SERVER_STATE : load();
  return state;
}
function commit(next: ProgressState) {
  state = { ...next, badges: { ...next.badges, ...newBadges(next) } };
  save(state);
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = load();
      listeners.forEach((fn) => fn());
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener('storage', onStorage);
  };
}

/** The whole progress state; renders the empty state on the server and during hydration. */
export function useProgress() {
  return useSyncExternalStore(subscribe, current, () => SERVER_STATE);
}
/** False on the server and during hydration, true once the browser state is in. */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

// ---------- dates ----------
export function dayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
function bump(s: ProgressState, change: Partial<DayRecord>): ProgressState {
  const k = dayKey();
  const d = s.days[k] ?? { xp: 0, lessons: 0, answered: 0, correct: 0 };
  return {
    ...s,
    xp: s.xp + (change.xp ?? 0),
    days: {
      ...s.days,
      [k]: {
        xp: d.xp + (change.xp ?? 0),
        lessons: d.lessons + (change.lessons ?? 0),
        answered: d.answered + (change.answered ?? 0),
        correct: d.correct + (change.correct ?? 0),
      },
    },
  };
}

// ---------- actions ----------
export function startLesson(slug: string) {
  const s = current();
  const rec = s.lessons[slug];
  commit({
    ...s,
    lastLesson: slug,
    lessons: rec ? s.lessons : { ...s.lessons, [slug]: { status: 'started', startedAt: new Date().toISOString() } },
  });
}

export function completeLesson(slug: string) {
  const s = current();
  const rec = s.lessons[slug] ?? { status: 'started', startedAt: new Date().toISOString() };
  if (rec.status === 'completed') return 0;
  const next = bump(s, { xp: XP.lesson, lessons: 1 });
  commit({ ...next, lastLesson: slug, lessons: { ...next.lessons, [slug]: { ...rec, status: 'completed', completedAt: new Date().toISOString() } } });
  return XP.lesson;
}

/** XP is paid only for answers better than the learner's best so far, so retrying never farms points. */
export function recordQuiz(slug: string, correct: number, total: number) {
  const s = current();
  const rec = s.lessons[slug] ?? { status: 'started' as const, startedAt: new Date().toISOString() };
  const best = rec.quiz?.best ?? 0;
  const gained = Math.max(0, correct - best) * XP.correctAnswer;
  const next = bump(s, { xp: gained, answered: total, correct });
  commit({
    ...next,
    lessons: {
      ...next.lessons,
      [slug]: { ...rec, quiz: { correct, total, best: Math.max(best, correct), attempts: (rec.quiz?.attempts ?? 0) + 1, at: new Date().toISOString() } },
    },
  });
  return gained;
}

export function explorePlayground(slug: string) {
  const s = current();
  const rec = s.lessons[slug] ?? { status: 'started' as const, startedAt: new Date().toISOString() };
  if (rec.explored) return 0;
  const next = bump(s, { xp: XP.playground });
  commit({ ...next, lessons: { ...next.lessons, [slug]: { ...rec, explored: true } } });
  return XP.playground;
}

export function setDailyGoal(goal: number) {
  const s = current();
  commit({ ...s, prefs: { ...s.prefs, dailyGoal: goal } });
}

export function resetProgress() {
  commit(empty());
}

export function exportProgress() {
  return JSON.stringify(current(), null, 2);
}
export function importProgress(json: string) {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    parsed = null;
  }
  const next = clean(parsed);
  if (!next) throw new Error('This file is not a Statistics for Everyone progress export.');
  commit(next);
}

// ---------- derived numbers ----------
/** A day counts as a learning day if it earned XP or any question was answered. Every count of days uses this. */
export const isActive = (d: DayRecord | undefined) => !!d && (d.xp > 0 || d.answered > 0);
export const activeDays = (s: ProgressState) => Object.keys(s.days).filter((k) => isActive(s.days[k]));
export const level = (xp: number) => Math.floor(xp / 100) + 1;
export const xpIntoLevel = (xp: number) => xp % 100;

/** Days in a row with any learning, counting today if active, else ending yesterday. Never negative, never a penalty. */
export function streak(s: ProgressState, today = new Date()) {
  const active = (d: Date) => isActive(s.days[dayKey(d)]);
  let d = active(today) ? today : addDays(today, -1);
  let n = 0;
  while (active(d)) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}
export function bestStreak(s: ProgressState) {
  const keys = activeDays(s).sort();
  let best = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const k of keys) {
    const [y, m, d] = k.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    run = prev && dayKey(addDays(prev, 1)) === k ? run + 1 : 1;
    best = Math.max(best, run);
    prev = date;
  }
  return best;
}
export function lastNDays(s: ProgressState, n = 7, today = new Date()) {
  return Array.from({ length: n }, (_, i) => {
    const d = addDays(today, i - (n - 1));
    const k = dayKey(d);
    return { key: k, date: d, ...(s.days[k] ?? { xp: 0, lessons: 0, answered: 0, correct: 0 }) };
  });
}
export const todayXp = (s: ProgressState) => s.days[dayKey()]?.xp ?? 0;
export const completedSlugs = (s: ProgressState) => Object.keys(s.lessons).filter((k) => s.lessons[k].status === 'completed');

// ---------- badges ----------
type CatalogLesson = (typeof catalog.lessons)[number];
const lessonsOf = (part: string) => catalog.lessons.filter((l: CatalogLesson) => l.part === part);

export const BADGES = [
  { id: 'first-steps', name: 'First steps', rule: 'Finish your first lesson.', test: (s: ProgressState) => completedSlugs(s).length >= 1 },
  { id: 'number-detective', name: 'Number detective', rule: 'Finish every lesson in Describing data.', test: (s: ProgressState) => lessonsOf('part-1').every((l) => s.lessons[l.slug]?.status === 'completed') },
  { id: 'data-explorer', name: 'Data explorer', rule: 'Try six different playgrounds.', test: (s: ProgressState) => Object.values(s.lessons).filter((r) => r.explored).length >= 6 },
  { id: 'sharp-eye', name: 'Sharp eye', rule: 'Answer ten lesson quizzes without a slip.', test: (s: ProgressState) => Object.values(s.lessons).filter((r) => r.quiz && r.quiz.best === r.quiz.total && r.quiz.total > 0).length >= 10 },
  { id: 'steady-habit', name: 'Steady habit', rule: 'Learn on seven different days. They need not be in a row.', test: (s: ProgressState) => activeDays(s).length >= 7 },
  { id: 'statistics-warrior', name: 'Statistics warrior', rule: 'Finish every lesson in Sampling, Testing and Regression.', test: (s: ProgressState) => ['part-4', 'part-5', 'part-6'].every((p) => lessonsOf(p).every((l) => s.lessons[l.slug]?.status === 'completed')) },
] as const;

function newBadges(s: ProgressState) {
  const earned: Record<string, string> = {};
  for (const b of BADGES) if (!s.badges[b.id] && b.test(s)) earned[b.id] = new Date().toISOString();
  return earned;
}
