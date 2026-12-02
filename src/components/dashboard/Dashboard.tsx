import catalog from '../../data/catalog.json';
import {
  BADGES,
  GOALS,
  LEVELS,
  bestStreak,
  completedSlugs,
  lastNDays,
  level,
  setDailyGoal,
  streak,
  todayXp,
  useHydrated,
  useProgress,
  xpIntoLevel,
} from '../../lib/progress';
import { Seg } from '../playgrounds/Frame';
import { GoalRing, WeekChart, WeekStrip } from './widgets';
import { url } from '../../lib/url';

export default function Dashboard() {
  const s = useProgress();
  const hydrated = useHydrated();
  const lessons = catalog.lessons;
  const done = new Set(completedSlugs(s));

  // the next lesson: the one you left unfinished, else the first one not done
  const last = s.lastLesson && !done.has(s.lastLesson) ? lessons.find((l) => l.slug === s.lastLesson) : undefined;
  const next = last ?? lessons.find((l) => !done.has(l.slug));
  const nextPart = catalog.parts.find((p) => p.id === next?.part);
  const isFresh = hydrated && Object.keys(s.lessons).length === 0;
  const cur = streak(s);
  const best = bestStreak(s);
  const today = todayXp(s);
  const week = lastNDays(s, 7);
  const weekXp = week.reduce((a, d) => a + d.xp, 0);
  const weekLessons = week.reduce((a, d) => a + d.lessons, 0);
  const weekAnswered = week.reduce((a, d) => a + d.answered, 0);
  const weekCorrect = week.reduce((a, d) => a + d.correct, 0);
  const earned = BADGES.filter((b) => s.badges[b.id]);
  const hadActivity = Object.keys(s.days).length > 0;

  const streakLine = !hydrated
    ? ''
    : cur > 0
      ? today > 0
        ? 'You learned today. Nice.'
        : 'One lesson today keeps the run going.'
      : hadActivity
        ? 'Welcome back. Any lesson today starts a fresh run.'
        : 'Finish a lesson to start your first run.';

  return (
    <div className="dash">
      <div className="dash-main">
        <section className="dash-next stock" aria-labelledby="next-title">
          {!hydrated ? (
            <div className="dash-skeleton" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          ) : next ? (
            <>
              <h2 id="next-title" className="dash-next-title">
                {next.title}
              </h2>
              <p className="dash-next-meta">
                {nextPart ? `${nextPart.number !== null ? `Part ${nextPart.number}, ${nextPart.title}` : nextPart.title}. ` : ''}
                {next.minutes} min, {LEVELS[next.difficulty as keyof typeof LEVELS].toLowerCase()}
                {next.playground ? ', with a playground' : ''}
              </p>
              <a className="btn btn--ink" href={url(`/topics/${next.slug}`)}>
                {isFresh ? 'Start the first lesson' : last ? 'Continue the lesson' : 'Start this lesson'}
              </a>
            </>
          ) : (
            <>
              <h2 id="next-title" className="dash-next-title">
                You have finished every lesson
              </h2>
              <p className="dash-next-meta">Keep the reference pages close, or retake a quiz to sharpen up.</p>
              <a className="btn btn--ink" href={url('/topics/practice-questions')}>
                Try the mixed practice questions
              </a>
            </>
          )}
        </section>

        <section className="dash-path" aria-labelledby="path-title">
          <div className="dash-sec-head">
            <h2 id="path-title">Your path</h2>
            <p className="fig">
              {hydrated ? done.size : 0} of {lessons.length} lessons
            </p>
          </div>
          <ol className="path-list">
            {catalog.parts.map((p) => {
              const ls = lessons.filter((l) => l.part === p.id);
              const n = hydrated ? ls.filter((l) => done.has(l.slug)).length : 0;
              const isCurrent = next?.part === p.id;
              return (
                <li key={p.id} className={`path-part ${isCurrent ? 'is-current' : ''}`}>
                  <details open={isCurrent}>
                    <summary>
                      <span className="path-name">{p.number !== null ? `${p.number}. ${p.title}` : p.title}</span>
                      <span className="path-count fig">
                        {n}/{ls.length}
                      </span>
                      <span className="meter path-meter" aria-hidden="true">
                        <span style={{ transform: `scaleX(${ls.length ? n / ls.length : 0})` }} />
                      </span>
                    </summary>
                    <ul className="path-lessons">
                      {ls.map((l) => {
                        const st = hydrated ? s.lessons[l.slug]?.status : undefined;
                        return (
                          <li key={l.slug}>
                            <a href={url(`/topics/${l.slug}`)} aria-current={l.slug === next?.slug ? 'step' : undefined}>
                              <span className={`path-mark ${st === 'completed' ? 'is-done' : st ? 'is-started' : ''}`} aria-hidden="true" />
                              <span className="path-lesson">{l.title}</span>
                              <span className="path-state">{st === 'completed' ? 'Finished' : st === 'started' ? 'Started' : `${l.minutes} min`}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      <aside className="dash-side" aria-label="Today and this week">
        <section className="dash-card well" aria-labelledby="goal-title">
          <h2 id="goal-title" className="dash-card-title">
            Today’s goal
          </h2>
          <div className="dash-goal">
            <GoalRing value={hydrated ? today : 0} goal={s.prefs.dailyGoal} />
            <p className="dash-note">{!hydrated ? '' : today >= s.prefs.dailyGoal ? 'Goal met. Anything more is a bonus.' : `${s.prefs.dailyGoal - today} XP to go. A lesson is 20.`}</p>
          </div>
          <Seg label="Daily goal" value={s.prefs.dailyGoal} onChange={setDailyGoal} options={GOALS.map((g) => ({ value: g, label: `${g} XP` }))} />
        </section>

        <section className="dash-card well" aria-labelledby="streak-title">
          <h2 id="streak-title" className="dash-card-title">
            Days in a row
          </h2>
          <p className="dash-big fig">{hydrated ? cur : 0}</p>
          <p className="dash-note">
            {streakLine}
            {hydrated && best > 0 ? ` Your best run is ${best} ${best === 1 ? 'day' : 'days'}.` : ''}
          </p>
          <WeekStrip state={s} />
        </section>

        <section className="dash-card well" aria-labelledby="week-title">
          <h2 id="week-title" className="dash-card-title">
            This week
          </h2>
          <dl className="dash-stats">
            <div>
              <dt>XP</dt>
              <dd className="fig">{hydrated ? weekXp : 0}</dd>
            </div>
            <div>
              <dt>Lessons</dt>
              <dd className="fig">{hydrated ? weekLessons : 0}</dd>
            </div>
            <div>
              <dt>Answers right</dt>
              <dd className="fig">{hydrated && weekAnswered ? `${Math.round((100 * weekCorrect) / weekAnswered)}%` : 'none yet'}</dd>
            </div>
          </dl>
          {hydrated && weekXp > 0 ? <WeekChart state={s} height={150} /> : <p className="dash-note">Your week’s XP appears here after your first lesson.</p>}
        </section>

        <section className="dash-card well" aria-labelledby="badge-title">
          <h2 id="badge-title" className="dash-card-title">
            Badges
          </h2>
          <p className="dash-note">
            {hydrated ? earned.length : 0} of {BADGES.length} earned. Level {hydrated ? level(s.xp) : 1}, {hydrated ? xpIntoLevel(s.xp) : 0} of 100 XP to the next.
          </p>
          {hydrated && earned.length > 0 && (
            <ul className="dash-badges">
              {earned.map((b) => (
                <li key={b.id} className="chip">
                  {b.name}
                </li>
              ))}
            </ul>
          )}
          <a className="link dash-more" href={url('/progress')}>
            See all badges and your history
          </a>
        </section>
      </aside>
    </div>
  );
}
