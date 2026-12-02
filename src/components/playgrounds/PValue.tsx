import { useRef, useState } from 'react';
import { Frame, Readout, Seg, Slider, useExplore } from './Frame';
import { Curve } from './Curve';
import { clamp, fmt, normalCdf, normalPdf, pct, rng } from '../../lib/stats';

const START = { n: 2000, base: 0.1, lift: 0.015 };

function twoProp(n: number, convA: number, convB: number) {
  const pA = convA / n;
  const pB = convB / n;
  const pool = (convA + convB) / (2 * n);
  const se = Math.sqrt(pool * (1 - pool) * (2 / n));
  const z = se ? (pB - pA) / se : 0;
  return { pA, pB, se, z, p: 2 * (1 - normalCdf(Math.abs(z))) };
}

export default function PValue() {
  const [s, setS] = useState(START);
  const [mode, setMode] = useState<'test' | 'aa'>('test');
  const [aa, setAa] = useState<number[]>([]);
  const seed = useRef(5);
  const explore = useExplore();
  const set = (k: keyof typeof START) => (v: number) => {
    explore();
    // the new rate can't drop below 0%, so the lift never goes below -base
    setS((p) => {
      const next = { ...p, [k]: v };
      return { ...next, lift: Math.max(next.lift, -next.base) };
    });
  };

  const convA = Math.round(s.n * s.base);
  const convB = Math.round(s.n * clamp(s.base + s.lift, 0, 1));
  const t = twoProp(s.n, convA, convB);
  const diff = t.pB - t.pA;
  const tail = Math.abs(diff);

  const runAA = (k: number) => {
    explore();
    const r = rng(seed.current++);
    const out: number[] = [];
    for (let i = 0; i < k; i++) {
      let a = 0;
      let b = 0;
      for (let j = 0; j < s.n; j++) {
        if (r() < s.base) a++;
        if (r() < s.base) b++;
      }
      out.push(twoProp(s.n, a, b).p);
    }
    setAa((x) => [...x, ...out]);
  };
  const aaHits = aa.filter((p) => p < 0.05).length;

  return (
    <Frame
      title="Is the new button better, or was it luck?"
      hint="Two versions of the checkout button, n users each. The curve is how the difference would wobble if the button changed nothing."
      onReset={() => {
        setS(START);
        setAa([]);
        setMode('test');
      }}
      readout={
        mode === 'test' ? (
          <Readout
            items={[
              { label: 'Old button', value: `${convA} of ${s.n.toLocaleString('en-GB')}` },
              { label: 'New button', value: `${convB} of ${s.n.toLocaleString('en-GB')}` },
              { label: 'z', value: fmt(t.z, 2) },
              { label: 'p-value, two-sided', value: t.p < 0.0001 ? 'under 0.0001' : fmt(t.p, 4), tone: 'signal' },
            ]}
          />
        ) : (
          <Readout
            items={[
              { label: 'A/A tests run', value: aa.length },
              { label: 'p below 0.05 by luck alone', value: aa.length ? `${aaHits} (${pct(aaHits / aa.length, 1)})` : 'none yet', tone: 'signal' },
            ]}
          />
        )
      }
      footnote={
        mode === 'test'
          ? t.p < 0.05
            ? `A difference this big would happen less than ${pct(Math.max(t.p, 0.0001), 2)} of the time if the buttons were identical, so it is unlikely to be pure luck. It does not say how much the lift is worth.`
            : `A gap this size turns up ${pct(t.p, 1)} of the time with identical buttons. Not enough evidence yet. That is not proof the buttons are the same.`
          : 'Both groups get the same button. With no real difference, about 1 test in 20 still comes out "significant" at 0.05. That is what α = 0.05 means.'
      }
    >
      <div className="flex flex-wrap gap-3 items-center">
        <Seg
          label="Experiment"
          value={mode}
          onChange={(v) => {
            explore();
            setMode(v);
          }}
          options={[
            { value: 'test', label: 'A/B test' },
            { value: 'aa', label: 'A/A test, no real change' },
          ]}
        />
      </div>
      <div className="pg-body has-side" style={{ marginTop: 0 }}>
        <div className="stock pg-sheet">
          <Curve
            label="Null distribution of the difference in conversion rates, with the observed difference and both tails shaded"
            pdf={(v) => normalPdf(v, 0, t.se || 1e-6)}
            xMin={-0.05}
            xMax={0.05}
            tickStep={0.01}
            tickFormat={(v) => `${fmt(v * 100, 0)}`}
            unit="difference, percentage points"
            shades={mode === 'test' ? [
              { from: tail, to: 0.05, tone: 'signal' },
              { from: -0.05, to: -tail, tone: 'signal' },
            ] : []}
            markers={mode === 'test' ? [{ at: diff, text: `observed ${fmt(diff * 100, 1)} pts`, tone: 'signal' }] : []}
          />
        </div>
        <div className="pg-controls">
          <Slider label="Users per version (n)" value={s.n} min={200} max={10000} step={100} onChange={set('n')} format={(v) => v.toLocaleString('en-GB')} />
          <Slider label="Old button converts" value={s.base} min={0.02} max={0.3} step={0.005} onChange={set('base')} format={(v) => pct(v, 1)} />
          {mode === 'test' ? (
            <Slider label="True lift of the new button" value={s.lift} min={Math.max(-0.03, -s.base)} max={0.04} step={0.0025} onChange={set('lift')} format={(v) => `${v >= 0 ? '+' : ''}${fmt(v * 100, 2)} pts`} />
          ) : (
            <div className="pg-list">
              <button type="button" className="btn btn--card btn--sm" onClick={() => runAA(1)}>
                Run 1 A/A test
              </button>
              <button type="button" className="btn btn--card btn--sm" onClick={() => runAA(100)}>
                Run 100
              </button>
            </div>
          )}
        </div>
      </div>
    </Frame>
  );
}
