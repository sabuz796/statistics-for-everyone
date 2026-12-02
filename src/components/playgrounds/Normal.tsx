import { useState } from 'react';
import { Frame, Readout, Seg, Slider, useExplore } from './Frame';
import { Curve, type Shade } from './Curve';
import { fmt, normalCdf, normalPdf, pct } from '../../lib/stats';

const START = { mu: 30, sigma: 5, a: 25, b: 35 };

export default function Normal() {
  const [s, setS] = useState(START);
  const [mode, setMode] = useState<'range' | 'rule'>('range');
  const explore = useExplore();
  const set = (k: keyof typeof START) => (v: number) => {
    explore();
    setS((p) => {
      const n = { ...p, [k]: v };
      if (k === 'a' && v > n.b) n.b = v;
      if (k === 'b' && v < n.a) n.a = v;
      return n;
    });
  };
  const p = normalCdf(s.b, s.mu, s.sigma) - normalCdf(s.a, s.mu, s.sigma);
  const shades: Shade[] =
    mode === 'range'
      ? [{ from: s.a, to: s.b, tone: 'signal' }]
      : [
          { from: s.mu - 3 * s.sigma, to: s.mu + 3 * s.sigma, tone: 'muted', opacity: 0.16 },
          { from: s.mu - 2 * s.sigma, to: s.mu + 2 * s.sigma, tone: 'muted', opacity: 0.2 },
          { from: s.mu - s.sigma, to: s.mu + s.sigma, tone: 'signal', opacity: 0.28 },
        ];

  return (
    <Frame
      title="Delivery times on a bell curve"
      hint="Set the average and spread of delivery times, then pick a window. The shaded area is the chance a delivery lands inside it."
      onReset={() => {
        setS(START);
        setMode('range');
      }}
      readout={
        mode === 'range' ? (
          <Readout
            items={[
              { label: `P(${fmt(s.a, 0)} to ${fmt(s.b, 0)} min)`, value: pct(p, 1), tone: 'signal' },
              { label: `Faster than ${fmt(s.a, 0)}`, value: pct(normalCdf(s.a, s.mu, s.sigma), 1) },
              { label: `Slower than ${fmt(s.b, 0)}`, value: pct(1 - normalCdf(s.b, s.mu, s.sigma), 1) },
            ]}
          />
        ) : (
          <Readout
            items={[
              { label: `Within 1 SD (${fmt(s.mu - s.sigma, 0)} to ${fmt(s.mu + s.sigma, 0)})`, value: pct(normalCdf(1) - normalCdf(-1), 1), tone: 'signal' },
              { label: 'Within 2 SD', value: pct(normalCdf(2) - normalCdf(-2), 1) },
              { label: 'Within 3 SD', value: pct(normalCdf(3) - normalCdf(-3), 1) },
            ]}
          />
        )
      }
      footnote="The 68, 95 and 99.7 rule holds for every normal curve, whatever its mean and spread."
    >
      <div className="pg-body has-side" style={{ marginTop: 0 }}>
        <div className="stock pg-sheet">
          <Curve
            label={`Normal curve, mean ${s.mu} minutes, standard deviation ${s.sigma}`}
            pdf={(v) => normalPdf(v, s.mu, s.sigma)}
            xMin={0}
            xMax={60}
            tickStep={10}
            unit="minutes"
            shades={shades}
            markers={[{ at: s.mu, text: `mean ${s.mu}`, tone: 'ink' }]}
          />
        </div>
        <div className="pg-controls">
          <Seg
            label="Show"
            value={mode}
            onChange={(v) => {
              explore();
              setMode(v);
            }}
            options={[
              { value: 'range', label: 'A window' },
              { value: 'rule', label: '68, 95, 99.7' },
            ]}
          />
          <Slider label="Mean (μ)" value={s.mu} min={15} max={45} onChange={set('mu')} format={(v) => `${v} min`} />
          <Slider label="Standard deviation (σ)" value={s.sigma} min={2} max={12} step={0.5} onChange={set('sigma')} format={(v) => `${v} min`} />
          {mode === 'range' && (
            <>
              <Slider label="From" value={s.a} min={0} max={60} onChange={set('a')} format={(v) => `${v} min`} />
              <Slider label="To" value={s.b} min={0} max={60} onChange={set('b')} format={(v) => `${v} min`} />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}
