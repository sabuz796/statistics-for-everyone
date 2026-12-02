import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { LEVELS, useHydrated, useProgress, type ProgressState } from '../../lib/progress';
import { url } from '../../lib/url';

export type LibraryLesson = {
  slug: string;
  title: string;
  part: string;
  number: string | null;
  kind: 'lesson' | 'review' | 'reference';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  minutes: number;
  playground: string | null;
  summary: string;
};
export type LibraryPart = { id: string; number: number | null; title: string; short: string };
export type Upcoming = { slug: string; part: string; title: string; difficulty: LibraryLesson['difficulty']; summary: string };

type Status = 'all' | 'new' | 'started' | 'done' | 'soon';
type Filters = { q: string; part: string; level: string; status: Status };
const DEFAULTS: Filters = { q: '', part: 'all', level: 'all', status: 'all' };

function statusOf(s: ProgressState, slug: string): Exclude<Status, 'all' | 'soon'> {
  const r = s.lessons[slug];
  if (!r) return 'new';
  return r.status === 'completed' ? 'done' : 'started';
}

export default function TopicLibrary({ lessons, parts, upcoming }: { lessons: LibraryLesson[]; parts: LibraryPart[]; upcoming: Upcoming[] }) {
  const progress = useProgress();
  const hydrated = useHydrated();
  const [f, setF] = useState<Filters>(DEFAULTS);

  // filters live in the URL, so a filtered library can be bookmarked and shared
  useEffect(() => {
    const u = new URLSearchParams(window.location.search);
    const pick = <T extends string>(v: string | null, allowed: readonly string[], fallback: T) => (v && allowed.includes(v) ? (v as T) : fallback);
    setF({
      q: u.get('q') ?? '',
      part: pick(u.get('part'), parts.map((p) => p.id), 'all'),
      level: pick(u.get('level'), Object.keys(LEVELS), 'all'),
      status: pick<Status>(u.get('status'), ['new', 'started', 'done', 'soon'], 'all'),
    });
  }, []);
  const update = (patch: Partial<Filters>) => {
    const next = { ...f, ...patch };
    setF(next);
    const u = new URLSearchParams();
    (Object.keys(next) as (keyof Filters)[]).forEach((k) => {
      if (next[k] && next[k] !== DEFAULTS[k]) u.set(k, next[k]);
    });
    const qs = u.toString();
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
  };

  const q = f.q.trim().toLowerCase();
  const matchText = (t: string, s: string) => !q || t.toLowerCase().includes(q) || s.toLowerCase().includes(q);
  const shown = useMemo(
    () =>
      lessons.filter(
        (l) =>
          (f.part === 'all' || l.part === f.part) &&
          (f.level === 'all' || l.difficulty === f.level) &&
          f.status !== 'soon' &&
          (f.status === 'all' || !hydrated || statusOf(progress, l.slug) === f.status) &&
          matchText(l.title, l.summary),
      ),
    [lessons, f, progress, hydrated, q],
  );
  const soon = upcoming.filter(
    (u) => (f.status === 'all' || f.status === 'soon') && (f.part === 'all' || u.part === f.part) && (f.level === 'all' || u.difficulty === f.level) && matchText(u.title, u.summary),
  );
  const done = hydrated ? lessons.filter((l) => statusOf(progress, l.slug) === 'done').length : 0;
  const active = f.q || f.part !== 'all' || f.level !== 'all' || f.status !== 'all';

  return (
    <div className="lib">
      <div className="lib-bar" role="search">
        <label className="lib-search">
          <span className="visually-hidden">Search topics</span>
          <Search size={18} aria-hidden="true" />
          <input className="field" type="search" placeholder="Search, for example “p-value”" value={f.q} onChange={(e) => update({ q: e.target.value })} autoComplete="off" />
        </label>
        <label className="lib-select">
          <span>Part</span>
          <select className="field" value={f.part} onChange={(e) => update({ part: e.target.value })}>
            <option value="all">All parts</option>
            {parts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.number !== null ? `${p.number}. ${p.title}` : p.title}
              </option>
            ))}
          </select>
        </label>
        <label className="lib-select">
          <span>Level</span>
          <select className="field" value={f.level} onChange={(e) => update({ level: e.target.value })}>
            <option value="all">Any level</option>
            {Object.entries(LEVELS).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className="lib-select">
          <span>Status</span>
          <select className="field" value={f.status} onChange={(e) => update({ status: e.target.value as Status })}>
            <option value="all">Everything</option>
            <option value="new">Not started</option>
            <option value="started">In progress</option>
            <option value="done">Finished</option>
            <option value="soon">Coming soon</option>
          </select>
        </label>
      </div>

      <div className="lib-summary" aria-live="polite">
        <p>
          {shown.length} {shown.length === 1 ? 'lesson' : 'lessons'}
          {soon.length ? ` and ${soon.length} coming soon` : ''}
          {hydrated && !active ? `. You have finished ${done} of ${lessons.length}.` : '.'}
        </p>
        {active && (
          <button type="button" className="btn btn--card btn--sm" onClick={() => update(DEFAULTS)}>
            Clear filters
          </button>
        )}
      </div>

      {shown.length === 0 && soon.length === 0 ? (
        <div className="lib-empty well">
          <p className="lib-empty-title">No topics match “{f.q || 'these filters'}”.</p>
          <p>Try a broader word, like “mean” or “test”, or clear the filters.</p>
        </div>
      ) : (
        parts.map((p) => {
          const rows = shown.filter((l) => l.part === p.id);
          const later = soon.filter((u) => u.part === p.id);
          if (!rows.length && !later.length) return null;
          const partDone = hydrated ? lessons.filter((l) => l.part === p.id && statusOf(progress, l.slug) === 'done').length : 0;
          const partTotal = lessons.filter((l) => l.part === p.id).length;
          return (
            <section key={p.id} className="lib-part" aria-labelledby={`part-${p.id}`}>
              <div className="lib-part-head">
                <h2 id={`part-${p.id}`}>{p.number !== null ? `${p.number}. ${p.title}` : p.title}</h2>
                <div className="lib-part-progress">
                  <span className="fig">
                    {partDone} / {partTotal}
                  </span>
                  <div className="meter" aria-hidden="true">
                    <span style={{ transform: `scaleX(${partTotal ? partDone / partTotal : 0})` }} />
                  </div>
                </div>
              </div>
              <ul className="lib-rows">
                {rows.map((l) => {
                  const st = hydrated ? statusOf(progress, l.slug) : 'new';
                  const best = progress.lessons[l.slug]?.quiz;
                  return (
                    <li key={l.slug}>
                      <a className="lib-row" href={url(`/topics/${l.slug}`)}>
                        <span className="lib-num fig">{l.number ?? ''}</span>
                        <span className="lib-main">
                          <span className="lib-title">{l.title}</span>
                          <span className="lib-sum">{l.summary}</span>
                        </span>
                        <span className="lib-facts">
                          <span>{l.minutes} min</span>
                          <span>{LEVELS[l.difficulty]}</span>
                          {l.playground && <span>Playground</span>}
                          {hydrated && best && (
                            <span className="fig">
                              Quiz {best.best}/{best.total}
                            </span>
                          )}
                        </span>
                        <span className="lib-status">
                          {st === 'done' ? <span className="pressed lib-pressed">Done</span> : st === 'started' ? <span className="chip">In progress</span> : null}
                        </span>
                      </a>
                    </li>
                  );
                })}
                {later.map((u) => (
                  <li key={u.slug}>
                    <div className="lib-row is-soon" aria-disabled="true">
                      <span className="lib-num" />
                      <span className="lib-main">
                        <span className="lib-title">{u.title}</span>
                        <span className="lib-sum">{u.summary}</span>
                      </span>
                      <span className="lib-facts">
                        <span>{LEVELS[u.difficulty]}</span>
                      </span>
                      <span className="lib-status">
                        <span className="chip">Coming soon</span>
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}
