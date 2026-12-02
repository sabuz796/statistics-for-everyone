import { useMemo, useRef, useState } from 'react';
import { Bar, ComposedChart, Line, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Frame, Readout, Seg, Slider, useExplore } from './Frame';
import { fmt, mean, normalPdf, randExp, rng, sd } from '../../lib/stats';

type Shape = 'skewed' | 'flat' | 'humps';
// population draws in minutes; each has a known mean and SD
const POPS: Record<Shape, { label: string; draw: (r: () => number) => number; mu: number; sigma: number }> = {
  skewed: { label: 'Skewed', draw: (r) => 5 + randExp(r, 1 / 10), mu: 15, sigma: 10 },
  flat: { label: 'Flat', draw: (r) => 5 + r() * 30, mu: 20, sigma: 30 / Math.sqrt(12) },
  humps: { label: 'Two humps', draw: (r) => (r() < 0.5 ? 10 : 30) + (r() - 0.5) * 6, mu: 20, sigma: Math.sqrt(100 + 3) },
};
const LO = 0;
const HI = 45;
const BIN = 1;

export default function CLT() {
  const [shape, setShape] = useState<Shape>('skewed');
  const [n, setN] = useState(5);
  const [means, setMeans] = useState<number[]>([]);
  const seed = useRef(11);
  const explore = useExplore();
  const pop = POPS[shape];

  const draw = (k: number) => {
    explore();
    const r = rng(seed.current++);
    const out: number[] = [];
    for (let i = 0; i < k; i++) {
      let t = 0;
      for (let j = 0; j < n; j++) t += pop.draw(r);
      out.push(t / n);
    }
    setMeans((m) => [...m, ...out].slice(-5000));
  };
  const reset = () => setMeans([]);

  const data = useMemo(() => {
    const bins = Array.from({ length: (HI - LO) / BIN }, (_, i) => ({ x: LO + i * BIN + BIN / 2, count: 0, curve: 0 }));
    for (const m of means) {
      const i = Math.floor((m - LO) / BIN);
      if (i >= 0 && i < bins.length) bins[i].count++;
    }
    const se = pop.sigma / Math.sqrt(n);
    if (means.length > 0) for (const b of bins) b.curve = means.length * BIN * normalPdf(b.x, pop.mu, se);
    return bins;
  }, [means, n, pop]);

  return (
    <Frame
      title="Averages turn into a bell, whatever you start with"
      hint="Pick an odd-shaped population of delivery times. Each draw takes n deliveries and records their average."
      onReset={() => {
        setShape('skewed');
        setN(5);
        reset();
      }}
      readout={
        <Readout
          items={[
            { label: 'Averages drawn', value: means.length.toLocaleString('en-GB') },
            { label: 'Mean of the averages', value: means.length ? fmt(mean(means), 2) : 'none yet' },
            { label: 'SD of the averages', value: means.length > 1 ? fmt(sd(means), 2) : 'none yet', tone: 'signal' },
            { label: 'Theory, σ ÷ √n', value: fmt(pop.sigma / Math.sqrt(n), 2) },
          ]}
        />
      }
      footnote={`Population mean ${fmt(pop.mu, 1)} minutes, SD ${fmt(pop.sigma, 2)}. The thin curve is the normal shape the theorem predicts. Raise n and the bars squeeze in by √n.`}
    >
      <div className="pg-body has-side" style={{ marginTop: 0 }}>
        <div className="stock pg-sheet" style={{ height: 320 }}>
          {means.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <p className="pg-note">No averages yet. Draw a sample to start the histogram.</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 0 }} barCategoryGap={0}>
                <XAxis dataKey="x" type="number" domain={[LO, HI]} ticks={[0, 10, 20, 30, 40]} tick={{ fill: 'var(--color-muted)', fontSize: 12 }} stroke="var(--color-rule-2)" tickLine={false} />
                <YAxis tick={{ fill: 'var(--color-muted)', fontSize: 12 }} stroke="var(--color-rule-2)" tickLine={false} width={40} allowDecimals={false} />
                <Bar dataKey="count" fill="var(--color-ink)" fillOpacity={0.6} isAnimationActive={false} />
                <Line dataKey="curve" type="monotone" dot={false} stroke="var(--color-accent-2)" strokeWidth={2} isAnimationActive={false} />
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </div>
        <div className="pg-controls">
          <Seg
            label="Population shape"
            value={shape}
            onChange={(v) => {
              explore();
              setShape(v);
              reset();
            }}
            options={(Object.keys(POPS) as Shape[]).map((k) => ({ value: k, label: POPS[k].label }))}
          />
          <Slider
            label="Deliveries per sample (n)"
            value={n}
            min={1}
            max={50}
            onChange={(v) => {
              explore();
              setN(v);
              reset();
            }}
          />
          <div className="pg-list">
            <button type="button" className="btn btn--card btn--sm" onClick={() => draw(1)}>
              Draw 1 sample
            </button>
            <button type="button" className="btn btn--card btn--sm" onClick={() => draw(500)}>
              Draw 500
            </button>
          </div>
        </div>
      </div>
    </Frame>
  );
}
