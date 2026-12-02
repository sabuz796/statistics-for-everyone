import { useState } from 'react';
import { Frame, Readout, Seg, useExplore } from './Frame';
import { DotLine } from './DotLine';
import { fmt, mean, sum } from '../../lib/stats';

const START = [2, 4, 4, 4, 5, 5, 7, 9];

export default function Spread() {
  const [values, setValues] = useState(START);
  const [divisor, setDivisor] = useState<'n-1' | 'n'>('n-1');
  const explore = useExplore();
  const m = mean(values);
  const sq = values.map((v) => (v - m) ** 2);
  const ss = sum(sq);
  const d = divisor === 'n-1' ? values.length - 1 : values.length;
  const variance = ss / d;
  const sdv = Math.sqrt(variance);
  const range = Math.max(...values) - Math.min(...values);

  return (
    <Frame
      title="Pull the late deliveries apart"
      hint="Eight deliveries, minutes late. Each bar is one value's distance from the mean. Variance is the average squared distance."
      onReset={() => {
        setValues(START);
        setDivisor('n-1');
      }}
      readout={
        <Readout
          items={[
            { label: 'Mean', value: fmt(m, 2) },
            { label: `Variance (÷ ${divisor === 'n-1' ? 'n − 1' : 'n'})`, value: fmt(variance, 3) },
            { label: 'Standard deviation', value: fmt(sdv, 2), tone: 'signal' },
            { label: 'Range', value: fmt(range, 1) },
          ]}
        />
      }
      footnote={`Sum of squared distances ${fmt(ss, 2)}, divided by ${d} gives ${fmt(variance, 3)}. The square root, ${fmt(sdv, 2)} minutes, is back in the data's own units.`}
    >
      <div className="stock pg-sheet">
        <DotLine
          label="Minutes late for eight deliveries"
          values={values}
          onChange={setValues}
          onInteract={explore}
          min={0}
          max={16}
          step={0.5}
          tickStep={2}
          unit="minutes late"
          height={250}
          overlay={(x, base) => {
            const sorted = values.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
            return (
              <>
                <line x1={x(m)} x2={x(m)} y1={14} y2={base} className="mark-signal" strokeWidth={2} />
                <text x={x(m)} y={10} textAnchor="middle" className="label-signal">
                  mean {fmt(m, 2)}
                </text>
                <line x1={x(m - sdv)} x2={x(m + sdv)} y1={30} y2={30} className="mark-ink" strokeWidth={1.5} />
                <line x1={x(m - sdv)} x2={x(m - sdv)} y1={25} y2={35} className="mark-ink" strokeWidth={1.5} />
                <line x1={x(m + sdv)} x2={x(m + sdv)} y1={25} y2={35} className="mark-ink" strokeWidth={1.5} />
                <text x={x(m + sdv) + 6} y={34} className="label-ink">
                  ±1 SD
                </text>
                {sorted.map(({ v }, k) => (
                  <line
                    key={k}
                    x1={x(m)}
                    x2={x(v)}
                    y1={48 + k * 6}
                    y2={48 + k * 6}
                    className="mark-muted"
                    strokeWidth={3}
                    strokeLinecap="round"
                    opacity={0.55}
                  />
                ))}
              </>
            );
          }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="pg-note">Divide the squared distances by</span>
        <Seg
          label="Divisor"
          value={divisor}
          onChange={(v) => {
            explore();
            setDivisor(v);
          }}
          options={[
            { value: 'n-1', label: 'n − 1, a sample' },
            { value: 'n', label: 'n, the whole population' },
          ]}
        />
      </div>
    </Frame>
  );
}
