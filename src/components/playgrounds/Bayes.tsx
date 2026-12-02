import { useState } from 'react';
import { motion } from 'motion/react';
import { Frame, Readout, Slider, useExplore } from './Frame';
import { fmt, pct } from '../../lib/stats';

// prior is on a log scale so rare and common conditions both fit on one slider
const PRIORS = [0.0001, 0.0002, 0.0005, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5];
const START = { prior: 3, sens: 0.99, fpr: 0.05 };
const N = 100000;

export default function Bayes() {
  const [s, setS] = useState(START);
  const explore = useExplore();
  const set = (k: keyof typeof START) => (v: number) => {
    explore();
    setS((p) => ({ ...p, [k]: v }));
  };
  const prior = PRIORS[s.prior];
  const sick = N * prior;
  const healthy = N - sick;
  const tp = sick * s.sens;
  const fp = healthy * s.fpr;
  const post = tp / (tp + fp);
  const positives = tp + fp;
  const tpShare = positives ? tp / positives : 0;

  return (
    <Frame
      title="You tested positive. Should you panic?"
      hint="Set how rare the disease is and how good the test is. Then look only at the people who tested positive."
      onReset={() => setS(START)}
      readout={
        <Readout
          items={[
            { label: 'Chance you are sick, given a positive test', value: pct(post, 1), tone: 'signal' },
            { label: 'Positive tests that are real', value: `${fmt(tp, 0)} of ${fmt(positives, 0)}` },
            { label: 'False alarms', value: fmt(fp, 0) },
          ]}
        />
      }
      footnote={`Out of ${N.toLocaleString('en-GB')} people, ${fmt(sick, 0)} are sick and the test catches ${fmt(tp, 0)} of them. But ${pct(s.fpr, 0)} of the ${fmt(healthy, 0)} healthy people also test positive: ${fmt(fp, 0)} false alarms.`}
    >
      <div className="pg-body has-side" style={{ marginTop: 0 }}>
        <div className="stock pg-sheet">
          <p className="pg-note" id="bayes-bar">
            Everyone who tested positive, {fmt(positives, 0)} people
          </p>
          <svg viewBox="0 0 680 120" className="pg-svg" role="img" aria-labelledby="bayes-bar" aria-describedby="bayes-legend">
            <rect x={0} y={20} width={680} height={56} rx={6} fill="var(--color-paper-3)" />
            <motion.rect
              x={0}
              y={20}
              height={56}
              rx={6}
              width={680}
              style={{ originX: 0 }}
              initial={false}
              animate={{ scaleX: Math.max(0.004, tpShare) }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              fill="var(--color-accent-2)"
            />
            <text x={4} y={100} className="label-signal">
              really sick {pct(tpShare, 1)}
            </text>
            <text x={676} y={100} textAnchor="end" className="label-ink">
              false alarms {pct(1 - tpShare, 1)}
            </text>
          </svg>
          <table className="pg-table" id="bayes-legend">
            <caption className="visually-hidden">Natural frequencies for {N.toLocaleString('en-GB')} people</caption>
            <thead>
              <tr>
                <th scope="col">{N.toLocaleString('en-GB')} people</th>
                <th scope="col">Sick</th>
                <th scope="col">Healthy</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Test positive</th>
                <td className="fig">{fmt(tp, 0)}</td>
                <td className="fig">{fmt(fp, 0)}</td>
              </tr>
              <tr>
                <th scope="row">Test negative</th>
                <td className="fig">{fmt(sick - tp, 0)}</td>
                <td className="fig">{fmt(healthy - fp, 0)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="pg-controls">
          <Slider label="How common the disease is" value={s.prior} min={0} max={PRIORS.length - 1} onChange={set('prior')} format={(i) => (PRIORS[i] >= 0.1 ? `${pct(PRIORS[i], 0)} of people` : `1 in ${fmt(1 / PRIORS[i], 0)}`)} />
          <Slider label="Test catches real cases (sensitivity)" value={s.sens} min={0.5} max={1} step={0.01} onChange={set('sens')} format={(v) => pct(v, 0)} />
          <Slider label="Test flags healthy people (false positive rate)" value={s.fpr} min={0.001} max={0.2} step={0.001} onChange={set('fpr')} format={(v) => pct(v, 1)} />
        </div>
      </div>
    </Frame>
  );
}
