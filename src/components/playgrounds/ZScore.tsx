import { useState } from 'react';
import { Frame, Readout, Slider, useExplore } from './Frame';
import { Curve } from './Curve';
import { fmt, normalCdf, normalPdf, pct } from '../../lib/stats';

const START = { x: 9, mu: 5, sigma: 2.14 };

export default function ZScore() {
  const [s, setS] = useState(START);
  const explore = useExplore();
  const set = (k: keyof typeof START) => (v: number) => {
    explore();
    setS((p) => ({ ...p, [k]: v }));
  };
  const z = (s.x - s.mu) / s.sigma;
  const below = normalCdf(z);
  const verdict = Math.abs(z) < 1 ? 'Ordinary. Most deliveries sit this close to the mean.' : Math.abs(z) < 2 ? 'A bit unusual, but nothing to call the rider about.' : Math.abs(z) < 3 ? 'Unusual. Worth a look.' : 'Very unusual. Check for a mistake or a real problem.';

  return (
    <Frame
      title="How unusual is a 9-minute late delivery?"
      hint="Move the delivery, or change the mean and standard deviation of all deliveries. The z-score counts standard deviations from the mean."
      onReset={() => setS(START)}
      readout={
        <Readout
          items={[
            { label: 'z-score', value: fmt(z, 2), tone: 'signal' },
            { label: 'Later than', value: pct(below, 1) },
            { label: 'Earlier than', value: pct(1 - below, 1) },
          ]}
        />
      }
      footnote={`${verdict} The percentages assume a roughly bell-shaped spread of delivery times.`}
    >
      <div className="pg-body has-side" style={{ marginTop: 0 }}>
        <div className="stock pg-sheet">
          <Curve
            label={`Normal curve with mean ${s.mu} and SD ${s.sigma}; the delivery sits at z = ${fmt(z, 2)}`}
            pdf={(v) => normalPdf(v, s.mu, s.sigma)}
            xMin={-4}
            xMax={16}
            tickStep={2}
            unit="minutes late"
            shades={[{ from: s.x, to: 16, tone: 'signal' }]}
            markers={[
              { at: s.mu, text: `mean ${fmt(s.mu, 1)}`, tone: 'ink' },
              { at: s.x, text: `z = ${fmt(z, 2)}`, tone: 'signal' },
            ]}
          />
        </div>
        <div className="pg-controls">
          <Slider label="This delivery, minutes late" value={s.x} min={-3} max={15} step={0.5} onChange={set('x')} />
          <Slider label="Mean of all deliveries" value={s.mu} min={0} max={10} step={0.5} onChange={set('mu')} />
          <Slider label="Standard deviation" value={s.sigma} min={0.5} max={5} step={0.01} onChange={set('sigma')} format={(v) => fmt(v, 2)} />
          <p className="pg-note">z = (value − mean) ÷ SD = ({fmt(s.x, 1)} − {fmt(s.mu, 1)}) ÷ {fmt(s.sigma, 2)} = {fmt(z, 2)}</p>
        </div>
      </div>
    </Frame>
  );
}
