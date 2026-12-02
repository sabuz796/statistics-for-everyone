import { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import catalog from '../../data/catalog.json';
import {
  BADGES,
  GOALS,
  bestStreak,
  completedSlugs,
  exportProgress,
  importProgress,
  isActive,
  lastNDays,
  level,
  resetProgress,
  setDailyGoal,
  streak,
  useHydrated,
  useProgress,
  xpIntoLevel,
} from '../../lib/progress';
import { Seg } from '../playgrounds/Frame';
import { WeekChart } from './widgets';
import { url } from '../../lib/url';

const DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

export default function ProgressView() {
  const s = useProgress();
  const hydrated = useHydrated();
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const done = new Set(hydrated ? completedSlugs(s) : []);
  const week = lastNDays(s, 7);
  const quizzes = hydrated
    ? catalog.lessons
        .filter((l) => s.lessons[l.slug]?.quiz)
        .map((l) => ({ ...l, quiz: s.lessons[l.slug].quiz! }))
        .sort((a, b) => b.quiz.at.localeCompare(a.quiz.at))
    : [];
  const xp = hydrated ? s.xp : 0;

  const download = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = 'statistics-progress.json';
    a.click();
    // revoke later: some browsers read the blob after click() returns
    setTimeout(() => URL.revokeObjectURL(href), 10_000);
    setMessage({ tone: 'ok', text: 'Sent statistics-progress.json to your downloads.' });
  };
  const upload = async (file: File) => {
    try {
      importProgress(await file.text());
      setMessage({ tone: 'ok', text: `Loaded progress from ${file.name}.` });
    } catch (e) {
      setMessage({ tone: 'error', text: e instanceof Error ? e.message : 'That file could not be read.' });
    }
  };

  return (
    <div className="prog">
      <section className="prog-top" aria-label="Totals">
        <dl className="prog-figs">
          <div>
            <dt>Level</dt>
            <dd className="fig">{level(xp)}</dd>
          </div>
          <div>
            <dt>Total XP</dt>
            <dd className="fig">{xp}</dd>
          </div>
          <div>
            <dt>Lessons finished</dt>
            <dd className="fig">
              {done.size} / {catalog.lessons.length}
            </dd>
          </div>
          <div>
            <dt>Days in a row</dt>
            <dd className="fig">{hydrated ? streak(s) : 0}</dd>
            <p className="dash-note">Best run: {hydrated ? bestStreak(s) : 0}</p>
          </div>
        </dl>
        <div className="prog-level">
          <div className="meter" aria-hidden="true">
            <span style={{ transform: `scaleX(${xpIntoLevel(xp) / 100})` }} />
          </div>
          <p className="dash-note">
            {100 - xpIntoLevel(xp)} XP to level {level(xp) + 1}. Lessons give 20, each newly right answer 5, each first go at a playground 5.
          </p>
        </div>
      </section>

      <section className="prog-week" aria-labelledby="pw-title">
        <h2 id="pw-title">The last seven days</h2>
        <div className="prog-week-grid">
          <div className="well prog-chart">{hydrated && week.some((d) => d.xp > 0) ? <WeekChart state={s} height={220} /> : <p className="dash-note">Nothing this week yet. Your XP per day shows here as you learn.</p>}</div>
          <dl className="prog-weekfigs">
            <div>
              <dt>XP</dt>
              <dd className="fig">{hydrated ? week.reduce((a, d) => a + d.xp, 0) : 0}</dd>
            </div>
            <div>
              <dt>Lessons finished</dt>
              <dd className="fig">{hydrated ? week.reduce((a, d) => a + d.lessons, 0) : 0}</dd>
            </div>
            <div>
              <dt>Questions answered</dt>
              <dd className="fig">{hydrated ? week.reduce((a, d) => a + d.answered, 0) : 0}</dd>
            </div>
            <div>
              <dt>Days you learned</dt>
              <dd className="fig">{hydrated ? week.filter(isActive).length : 0} of 7</dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="pp-title">
        <h2 id="pp-title">By part</h2>
        <table className="prog-table">
          <thead>
            <tr>
              <th scope="col">Part</th>
              <th scope="col">Finished</th>
              <th scope="col" className="prog-meter-col">
                Progress
              </th>
            </tr>
          </thead>
          <tbody>
            {catalog.parts.map((p) => {
              const ls = catalog.lessons.filter((l) => l.part === p.id);
              const n = ls.filter((l) => done.has(l.slug)).length;
              return (
                <tr key={p.id}>
                  <th scope="row">
                    <a className="link" href={url(`/topics?part=${p.id}`)}>
                      {p.number !== null ? `${p.number}. ${p.title}` : p.title}
                    </a>
                  </th>
                  <td className="fig">
                    {n} / {ls.length}
                  </td>
                  <td className="prog-meter-col">
                    <div className="meter" aria-hidden="true">
                      <span style={{ transform: `scaleX(${ls.length ? n / ls.length : 0})` }} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="pb-title">
        <h2 id="pb-title">Badges</h2>
        <ul className="prog-badges">
          {BADGES.map((b) => {
            const at = hydrated ? s.badges[b.id] : undefined;
            return (
              <li key={b.id} className={at ? 'stock is-earned' : 'well'}>
                <p className="prog-badge-name">{b.name}</p>
                <p className="prog-badge-rule">{b.rule}</p>
                <p className="prog-badge-state">{at ? <span className="pressed">Earned {DATE.format(new Date(at))}</span> : 'Not yet'}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="pq-title">
        <h2 id="pq-title">Quiz history</h2>
        {quizzes.length === 0 ? (
          <p className="dash-note prog-empty">No quizzes answered yet. Every lesson ends with a short one.</p>
        ) : (
          <table className="prog-table">
            <thead>
              <tr>
                <th scope="col">Lesson</th>
                <th scope="col">Last score</th>
                <th scope="col">Best</th>
                <th scope="col">Tries</th>
              </tr>
            </thead>
            <tbody>
              {quizzes.map((q) => (
                <tr key={q.slug}>
                  <th scope="row">
                    <a className="link" href={url(`/topics/${q.slug}#quiz-title`)}>
                      {q.title}
                    </a>
                  </th>
                  <td className="fig">
                    {q.quiz.correct} / {q.quiz.total}
                  </td>
                  <td className="fig">
                    {q.quiz.best} / {q.quiz.total}
                  </td>
                  <td className="fig">{q.quiz.attempts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section aria-labelledby="ps-title" className="prog-settings">
        <h2 id="ps-title">Settings</h2>
        <div className="prog-set-row">
          <div>
            <p className="prog-set-name">Daily goal</p>
            <p className="dash-note">How much XP counts as a good day. Change it whenever you like.</p>
          </div>
          <Seg label="Daily goal" value={s.prefs.dailyGoal} onChange={setDailyGoal} options={GOALS.map((g) => ({ value: g, label: `${g} XP` }))} />
        </div>
        <div className="prog-set-row">
          <div>
            <p className="prog-set-name">Move your progress</p>
            <p className="dash-note">Progress lives in this browser. Save it to a file to keep a copy or move to another device.</p>
          </div>
          <div className="pg-list">
            <button type="button" className="btn btn--card btn--sm" onClick={download} disabled={!hydrated}>
              <Download size={16} aria-hidden="true" />
              Save to a file
            </button>
            <button type="button" className="btn btn--card btn--sm" onClick={() => fileRef.current?.click()} disabled={!hydrated}>
              <Upload size={16} aria-hidden="true" />
              Load from a file
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="visually-hidden"
              tabIndex={-1}
              aria-hidden="true"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) upload(f);
                e.target.value = '';
              }}
            />
          </div>
        </div>
        <div className="prog-set-row">
          <div>
            <p className="prog-set-name">Start over</p>
            <p className="dash-note">Clears every finished lesson, quiz score, badge and day of XP in this browser.</p>
          </div>
          {confirming ? (
            <div className="prog-confirm" role="alertdialog" aria-labelledby="reset-q">
              <p id="reset-q" className="dash-note">
                This deletes {done.size} finished {done.size === 1 ? 'lesson' : 'lessons'} and {xp} XP. It cannot be undone unless you saved a file.
              </p>
              <div className="pg-list">
                <button
                  type="button"
                  className="btn btn--card btn--sm"
                  onClick={() => {
                    resetProgress();
                    setConfirming(false);
                    setMessage({ tone: 'ok', text: 'Progress cleared.' });
                  }}
                >
                  Delete my progress
                </button>
                <button type="button" className="btn btn--card btn--sm" onClick={() => setConfirming(false)} autoFocus>
                  Keep it
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className="btn btn--card btn--sm" onClick={() => setConfirming(true)} disabled={!hydrated}>
              Reset progress
            </button>
          )}
        </div>
        {message && (
          <p className={`prog-msg ${message.tone === 'error' ? 'is-error' : ''}`} role="status">
            {message.text}
          </p>
        )}
      </section>
    </div>
  );
}
