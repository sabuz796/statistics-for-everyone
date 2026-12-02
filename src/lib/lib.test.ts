// Run with: npm test   (Node's built-in test runner, no extra packages)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { binomPmf, fmt, linearFit, mean, median, modes, normalCdf, normalInv, quantile, sd } from './stats.ts';
import { activeDays, bestStreak, clean, dayKey, recordQuiz, streak, type ProgressState } from './progress.ts';

const near = (a: number, b: number, tol = 1e-6) => assert.ok(Math.abs(a - b) < tol, `${a} is not close to ${b}`);

test('centre and spread match the guide (sample SD divides by n - 1)', () => {
  assert.equal(mean([22, 23, 24, 25, 26]), 24);
  assert.equal(median([22, 23, 24, 95]), 23.5);
  assert.deepEqual(modes([2, 3, 3, 5, 5]), [3, 5]);
  assert.deepEqual(modes([1, 2, 3]), []);
  near(sd([2, 4, 4, 4, 5, 5, 7, 9]), 2.13809, 1e-5);
});

test('quantiles use numpy linear interpolation', () => {
  assert.equal(quantile([1, 2, 3, 4], 0.25), 1.75);
  assert.equal(quantile([1, 2, 3, 4], 0.75), 3.25);
});

test('normal and binomial distributions', () => {
  near(normalCdf(1.96), 0.975, 1e-4);
  near(normalInv(0.975), 1.959964, 1e-6);
  near(normalInv(0.5), 0);
  let total = 0;
  for (let k = 0; k <= 20; k++) total += binomPmf(k, 20, 0.3);
  near(total, 1);
});

test('a perfect line fits exactly', () => {
  const f = linearFit([1, 2, 3, 4], [3, 5, 7, 9]);
  near(f.b0, 1);
  near(f.b1, 2);
  near(f.r2, 1);
});

test('fmt never shows minus zero', () => {
  assert.equal(fmt(-0.001, 2), '0');
  assert.equal(fmt(1234.5, 1), '1,234.5');
});

const withDays = (days: Record<string, Partial<ProgressState['days'][string]>>): ProgressState => ({
  version: 1,
  createdAt: '',
  xp: 0,
  lessons: {},
  badges: {},
  prefs: { dailyGoal: 40 },
  days: Object.fromEntries(Object.entries(days).map(([k, d]) => [k, { xp: 0, lessons: 0, answered: 0, correct: 0, ...d }])),
});

test('streaks and day counts use the same rule', () => {
  const today = new Date(2026, 11, 2);
  const day = (n: number) => dayKey(new Date(2026, 11, 2 - n));
  // yesterday only a quiz retake (no XP), the day before a lesson
  const s = withDays({ [day(1)]: { answered: 3 }, [day(2)]: { xp: 20 } });
  assert.equal(streak(s, today), 2, 'today not yet active, so the run ends yesterday');
  assert.equal(bestStreak(s), 2);
  assert.equal(activeDays(s).length, 2, 'the quiz-only day counts here too');
  assert.equal(streak(withDays({ [day(3)]: { xp: 5 } }), today), 0, 'a gap resets the run without going negative');
});

test('a quiz pays XP only for answers better than your best', () => {
  assert.equal(recordQuiz('test-lesson', 2, 3), 10);
  assert.equal(recordQuiz('test-lesson', 2, 3), 0);
  assert.equal(recordQuiz('test-lesson', 3, 3), 5);
});

test('imported files keep only well-formed data', () => {
  assert.equal(clean({ version: 2, lessons: {} }), null);
  assert.equal(clean('not json'), null);
  const s = clean({
    version: 1,
    xp: '50',
    lessons: { a: { status: 'completed', startedAt: '2026-12-01T10:00:00Z', quiz: { at: 5 } }, b: null, c: { status: 'odd' } },
    days: { '2026-12-01': { xp: 20 }, nonsense: { xp: 5 } },
    badges: { 'first-steps': 'yesterday', 'sharp-eye': '2026-12-01T10:00:00Z' },
    prefs: null,
  });
  assert.ok(s);
  assert.equal(s.xp, 0, 'text instead of a number becomes 0');
  assert.deepEqual(Object.keys(s.lessons), ['a']);
  assert.equal(s.lessons.a.quiz, undefined, 'a broken quiz record is dropped');
  assert.deepEqual(Object.keys(s.days), ['2026-12-01']);
  assert.deepEqual(Object.keys(s.badges), ['sharp-eye']);
  assert.equal(s.prefs.dailyGoal, 40);
});
