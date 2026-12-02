import { useHydrated, useProgress } from '../../lib/progress';

/** Shows "Finished" or "In progress" once the browser's progress is known; nothing before. */
export default function LessonStatus({ slug }: { slug: string }) {
  const s = useProgress();
  const hydrated = useHydrated();
  if (!hydrated) return null;
  const rec = s.lessons[slug];
  if (rec?.status === 'completed') return <span className="chip chip--done">Finished</span>;
  return null;
}
