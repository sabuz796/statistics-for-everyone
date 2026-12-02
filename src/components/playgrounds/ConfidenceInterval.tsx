import { scaleLinear } from 'd3';
import { useRef, useState } from 'react';
import { Frame, Readout, Seg, Slider, useExplore } from './Frame';
import { fmt, normalInv, pct, randNormal, rng } from '../../lib/stats';

const MU = 30;
const SIGMA = 8;
type Interval = { lo: number; hi: number; mean: number; hit: boolean };

export default function ConfidenceInterval() {
  const [n, setN] = useState(25);
  const [level, setLevel] = useState<0.9 | 0.95 | 0.99>(0.95);
  const [list, setList] = useState<Interval[]>([]);
  const seed = useRef(3);
  const explore = useExplore();
  const z = normalInv(1 - (1 - level) / 2);
  const half = (z * SIGMA) / Math.sqrt(n);

  const draw = (k: number) => {
    explore();
    const r = rng(seed.current++);
    const out: Interval[] = [];
    for (let i = 0; i < k; i++) {
      let t = 0;
      for (let j = 0; j < n; j++) t += randNormal(r, MU, SIGMA);
      const m = t / n;
      out.push({ lo: m - half, hi: m + half, mean: m, hit: m - half <= MU && MU <= m + half });
    }
    setList((l) => [...l, ...out]);
  };

  const shown = list.slice(-50);
  const hits = list.filter((i) => i.hit).length;
  const x = scaleLinear().domain([20, 40]).range([30, 650]);
  const rowH = 6;
  const H = 50 * rowH + 50;

  return (
    <Frame
      title="What 95% confident really means"
      hint="The true mean delivery time is 30 minutes. Each line is one survey's interval. Coral lines missed the truth."
      onReset={() => {
        setList([]);
        setN(25);
        setLevel(0.95);
      }}
      readout={
        <Readout
          items={[
            { label: 'Intervals drawn', value: list.length },
            { label: 'Caught the true mean', value: list.length ? pct(hits / list.length, 1) : 'none yet', tone: 'signal' },
            { label: 'Half-width', value: `± ${fmt(half, 2)} min` },
          ]}
        />
      }
      footnote={`Here the spread (σ = ${SIGMA}) is known, so each interval is mean ± ${fmt(z, 3)} × σ ÷ √n. The confidence belongs to the method: about ${pct(level, 0)} of intervals built this way catch the truth. Any single interval either did or did not.`}
    >
      <div className="pg-body has-side" style={{ marginTop: 0 }}>
        <div className="stock pg-sheet">
          {list.length === 0 ? (
            <div className="grid place-items-center text-center" style={{ minHeight: 240 }}>
              <p className="pg-note">No surveys yet. Run some to see their intervals.</p>
            </div>
          ) : (
            <svg viewBox={`0 0 680 ${H}`} className="pg-svg" role="img" aria-label={`${shown.length} most recent intervals; ${shown.filter((i) => !i.hit).length} missed the true mean`}>
              <line x1={x(MU)} x2={x(MU)} y1={0} y2={H - 30} className="mark-ink" strokeWidth={1.5} />
              <text x={x(MU)} y={H - 12} textAnchor="middle" className="label-ink">
                true mean 30
              </text>
              {shown.map((iv, i) => (
                <g key={list.length - shown.length + i} transform={`translate(0, ${8 + i * rowH})`}>
                  <line x1={x(Math.max(20, iv.lo))} x2={x(Math.min(40, iv.hi))} y1={0} y2={0} className={iv.hit ? 'mark-muted' : 'mark-signal'} strokeWidth={iv.hit ? 2 : 3} />
                </g>
              ))}
              {[20, 25, 35, 40].map((t) => (
                <text key={t} x={x(t)} y={H - 12} textAnchor="middle">
                  {t}
                </text>
              ))}
            </svg>
          )}
        </div>
        <div className="pg-controls">
          <Seg
            label="Confidence level"
            value={level}
            onChange={(v) => {
              explore();
              setLevel(v);
              setList([]);
            }}
            options={[
              { value: 0.9, label: '90%' },
              { value: 0.95, label: '95%' },
              { value: 0.99, label: '99%' },
            ]}
          />
          <Slider
            label="Customers per survey (n)"
            value={n}
            min={5}
            max={200}
            step={5}
            onChange={(v) => {
              explore();
              setN(v);
              setList([]);
            }}
          />
          <div className="pg-list">
            <button type="button" className="btn btn--card btn--sm" onClick={() => draw(1)}>
              Run 1 survey
            </button>
            <button type="button" className="btn btn--card btn--sm" onClick={() => draw(100)}>
              Run 100
            </button>
          </div>
        </div>
      </div>
    </Frame>
  );
}
