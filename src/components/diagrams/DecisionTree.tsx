import { useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';

type Option = { label: string; to: string };
type DNode = { q?: string; options?: Option[]; result?: string; note?: string };
type Props = { title: string; start: string; nodes: Record<string, DNode> };

/** A flowchart you walk one question at a time. The whole tree stays readable below it. */
export default function DecisionTree({ title, start, nodes }: Props) {
  const [path, setPath] = useState<{ id: string; answer?: string }[]>([{ id: start }]);
  const here = nodes[path[path.length - 1].id];

  const choose = (o: Option) =>
    setPath((p) => [...p.slice(0, -1), { ...p[p.length - 1], answer: o.label }, { id: o.to }]);
  const back = () => setPath((p) => (p.length > 1 ? [...p.slice(0, -2), { id: p[p.length - 2].id }] : p));
  const restart = () => setPath([{ id: start }]);

  return (
    <figure className="dt desk">
      <figcaption className="dt-title">{title}</figcaption>
      {path.length > 1 && (
        <ol className="dt-trail" aria-label="Your answers so far">
          {path.slice(0, -1).map((s, i) => (
            <li key={i}>
              <span className="dt-q">{nodes[s.id].q}</span> <span className="dt-a">{s.answer}</span>
            </li>
          ))}
        </ol>
      )}
      <div className="dt-card stock" aria-live="polite">
        {here.result ? (
          <>
            <p className="dt-result">{here.result}</p>
            {here.note && <p className="dt-note">{here.note}</p>}
          </>
        ) : (
          <>
            <p className="dt-question">{here.q}</p>
            <div className="dt-options">
              {here.options?.map((o) => (
                <button key={o.label} type="button" className="btn btn--card btn--sm" onClick={() => choose(o)}>
                  {o.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      {path.length > 1 && (
        <div className="dt-actions">
          <button type="button" className="btn btn--card btn--sm" onClick={back}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back one step
          </button>
          <button type="button" className="btn btn--card btn--sm" onClick={restart}>
            <RotateCcw size={16} aria-hidden="true" />
            Start again
          </button>
        </div>
      )}
      <details className="dt-all">
        <summary>See the whole tree</summary>
        <TreeList id={start} nodes={nodes} />
      </details>
    </figure>
  );
}

function TreeList({ id, nodes, seen = new Set<string>() }: { id: string; nodes: Record<string, DNode>; seen?: Set<string> }) {
  const n = nodes[id];
  if (n.result) return <strong>{n.result}</strong>;
  return (
    <>
      {n.q}
      <ul>
        {n.options?.map((o) => (
          <li key={o.label}>
            <span className="dt-a">{o.label}:</span> <TreeList id={o.to} nodes={nodes} seen={seen} />
          </li>
        ))}
      </ul>
    </>
  );
}
