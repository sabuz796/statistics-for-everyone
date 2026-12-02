import { useState } from 'react';
import { Frame, Readout, useExplore } from './Frame';
import { DotLine } from './DotLine';
import { fiveNumber, fmt } from '../../lib/stats';

const START = [2, 4, 4, 4, 5, 5, 7, 9];

export default function BoxPlot() {
  const [values, setValues] = useState(START);
  const explore = useExplore();
  const f = fiveNumber(values);

  return (
    <Frame
      title="Build a box plot from eight deliveries"
      hint="Drag the dots. The box holds the middle half; anything past a dashed fence is flagged as an outlier."
      onReset={() => setValues(START)}
      readout={
        <Readout
          items={[
            { label: 'Q1', value: fmt(f.q1, 2) },
            { label: 'Median', value: fmt(f.median, 2) },
            { label: 'Q3', value: fmt(f.q3, 2) },
            { label: 'IQR', value: fmt(f.iqr, 2) },
            { label: 'Fences', value: `${fmt(f.lowFence, 2)} and ${fmt(f.highFence, 2)}` },
            { label: 'Outliers', value: f.outliers.length ? f.outliers.join(', ') : 'none', tone: f.outliers.length ? 'signal' : undefined },
          ]}
        />
      }
      footnote="Quartiles use linear interpolation, the same as numpy and pandas. Fences sit 1.5 × IQR beyond the box."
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
          height={240}
          overlay={(x) => {
            const top = 24;
            const h = 40;
            const mid = top + h / 2;
            return (
              <g aria-hidden="true">
                <line x1={x(f.whiskerLow)} x2={x(f.q1)} y1={mid} y2={mid} className="mark-ink" strokeWidth={1.5} />
                <line x1={x(f.q3)} x2={x(f.whiskerHigh)} y1={mid} y2={mid} className="mark-ink" strokeWidth={1.5} />
                <line x1={x(f.whiskerLow)} x2={x(f.whiskerLow)} y1={mid - 9} y2={mid + 9} className="mark-ink" strokeWidth={1.5} />
                <line x1={x(f.whiskerHigh)} x2={x(f.whiskerHigh)} y1={mid - 9} y2={mid + 9} className="mark-ink" strokeWidth={1.5} />
                <rect x={x(f.q1)} y={top} width={Math.max(1, x(f.q3) - x(f.q1))} height={h} fill="var(--color-paper-3)" stroke="var(--color-ink)" strokeWidth={1.5} rx={3} />
                <line x1={x(f.median)} x2={x(f.median)} y1={top} y2={top + h} className="mark-ink" strokeWidth={2.5} />
                {[f.lowFence, f.highFence].map((v, i) =>
                  v >= 0 && v <= 16 ? <line key={i} x1={x(v)} x2={x(v)} y1={top - 10} y2={top + h + 10} className="mark-muted" strokeDasharray="3 4" strokeWidth={1.2} /> : null,
                )}
                {f.outliers.map((v, i) => (
                  <circle key={i} cx={x(v)} cy={mid} r={5} className="mark-signal" />
                ))}
              </g>
            );
          }}
        />
      </div>
    </Frame>
  );
}
