import { useMemo, useState } from 'react';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Frame, Readout, Slider, useExplore } from './Frame';
import { binomPmf, fmt, pct } from '../../lib/stats';

const START = { n: 200, p: 0.05, k: 15 };

export default function Binomial() {
  const [s, setS] = useState(START);
  const explore = useExplore();
  const set = (key: keyof typeof START) => (v: number) => {
    explore();
    setS((prev) => {
      const next = { ...prev, [key]: v };
      next.k = Math.min(next.k, next.n);
      return next;
    });
  };
  const data = useMemo(() => {
    const mu = s.n * s.p;
    const sd = Math.sqrt(s.n * s.p * (1 - s.p));
    const lo = Math.max(0, Math.floor(mu - 4.5 * sd - 1));
    const hi = Math.min(s.n, Math.ceil(mu + 4.5 * sd + 1));
    return Array.from({ length: hi - lo + 1 }, (_, i) => ({ k: lo + i, p: binomPmf(lo + i, s.n, s.p) }));
  }, [s.n, s.p]);
  let atLeast = 0;
  for (let k = s.k; k <= s.n; k++) atLeast += binomPmf(k, s.n, s.p);
  const mu = s.n * s.p;
  const sd = Math.sqrt(mu * (1 - s.p));

  return (
    <Frame
      title="How many visitors will order?"
      hint="Each of n visitors orders with chance p, independently. Coral bars are the outcomes with at least k orders."
      onReset={() => setS(START)}
      readout={
        <Readout
          items={[
            { label: `P(at least ${s.k} orders)`, value: fmt(atLeast, 4), tone: 'signal' },
            { label: 'Expected orders (np)', value: fmt(mu, 1) },
            { label: 'Standard deviation', value: fmt(sd, 2) },
          ]}
        />
      }
      footnote={`In scipy that is stats.binom.sf(${s.k - 1}, ${s.n}, ${s.p}), with k − 1 inside, because sf(x) gives P(X > x). The lesson's example, 200 visitors at 5%, gives 0.0781 for at least 15.`}
    >
      <div className="pg-body has-side" style={{ marginTop: 0 }}>
        <div className="stock pg-sheet" style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 0 }} barCategoryGap={1} accessibilityLayer>
              <XAxis dataKey="k" tick={{ fill: 'var(--color-muted)', fontSize: 12 }} stroke="var(--color-rule-2)" tickLine={false} interval="preserveStartEnd" minTickGap={16} />
              <YAxis tick={{ fill: 'var(--color-muted)', fontSize: 12 }} stroke="var(--color-rule-2)" tickLine={false} width={44} tickFormatter={(v: number) => fmt(v, 2)} />
              <Tooltip
                cursor={{ fill: 'var(--color-paper-3)' }}
                contentStyle={{ background: 'var(--color-cotton)', border: '1px solid var(--color-rule-2)', borderRadius: 6, color: 'var(--color-print)' }}
                labelFormatter={(k) => `${k} orders`}
                formatter={(v) => [fmt(Number(v), 4), 'probability']}
              />
              <Bar dataKey="p" isAnimationActive={false} radius={[2, 2, 0, 0]}>
                {data.map((d) => (
                  <Cell key={d.k} fill={d.k >= s.k ? 'var(--color-accent-2)' : 'var(--color-ink)'} fillOpacity={d.k >= s.k ? 1 : 0.55} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="pg-controls">
          <Slider label="Visitors (n)" value={s.n} min={5} max={400} step={5} onChange={set('n')} />
          <Slider label="Chance each one orders (p)" value={s.p} min={0.01} max={0.9} step={0.01} onChange={set('p')} format={(v) => pct(v, 0)} />
          <Slider label="At least k orders" value={s.k} min={0} max={Math.min(s.n, 120)} onChange={set('k')} />
        </div>
      </div>
    </Frame>
  );
}
