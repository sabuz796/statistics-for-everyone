import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { BADGES, completeLesson, startLesson, todayXp, useHydrated, useProgress } from '../../lib/progress';
import { url } from '../../lib/url';

type Props = {
  slug: string;
  keyPoints: string[];
  next: { slug: string; title: string } | null;
};

/** The end of a lesson: what to keep, the finish button, and the way on. */
export default function LessonComplete({ slug, keyPoints, next }: Props) {
  const s = useProgress();
  const hydrated = useHydrated();
  const [gained, setGained] = useState(0);
  const [badgesBefore, setBadgesBefore] = useState<string[] | null>(null);

  useEffect(() => {
    startLesson(slug);
  }, [slug]);

  const done = s.lessons[slug]?.status === 'completed';
  const goal = s.prefs.dailyGoal;
  const today = todayXp(s);
  const fresh = badgesBefore ? BADGES.filter((b) => s.badges[b.id] && !badgesBefore.includes(b.id)) : [];

  const finish = () => {
    setBadgesBefore(Object.keys(s.badges));
    setGained(completeLesson(slug));
  };

  return (
    <section className="finish stock" aria-labelledby="finish-title">
      <div className="finish-keep">
        <h2 id="finish-title" className="finish-title">
          What to keep
        </h2>
        <ul>
          {keyPoints.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </div>
      <div className="finish-act" aria-live="polite">
        {done ? (
          <>
            <p className="finish-done">
              <span className="pressed">Done</span>
            </p>
            <p className="finish-note">
              {gained ? `+${gained} XP. ` : ''}
              Today {today} of {goal} XP{today >= goal ? ', goal met.' : '.'}
            </p>
            {fresh.map((b) => (
              <p key={b.id} className="finish-note">
                New badge: <strong>{b.name}</strong>. {b.rule}
              </p>
            ))}
          </>
        ) : (
          <>
            <button type="button" className="btn btn--card" onClick={finish} disabled={!hydrated}>
              <Check size={18} aria-hidden="true" />
              Mark this lesson done
            </button>
            <p className="finish-note">Finishing a lesson adds 20 XP.</p>
          </>
        )}
        {next ? (
          <a className="btn btn--ink finish-next" href={url(`/topics/${next.slug}`)}>
            Next: {next.title}
          </a>
        ) : (
          <a className="btn btn--ink finish-next" href={url('/progress')}>
            See everything you finished
          </a>
        )}
      </div>
    </section>
  );
}
