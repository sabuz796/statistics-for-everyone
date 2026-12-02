import { useState } from 'react';
import { Frame, Readout, Seg, useExplore } from './Frame';
import { Scatter, type Pt } from './Scatter';
import { fmt, linearFit } from '../../lib/stats';

const FIVE: Pt[] = [
  { x: 1, y: 15 },
  { x: 2, y: 18 },
  { x: 3, y: 20 },
  { x: 4, y: 25 },
  { x: 5, y: 27 },
];

export default function Regression() {
  const [pts, setPts] = useState(FIVE);
  const [show, setShow] = useState<'lines' | 'squares'>('lines');
  const explore = useExplore();
  const fit = linearFit(
    pts.map((p) => p.x),
    pts.map((p) => p.y),
  );
  const ok = Number.isFinite(fit.b1);

  return (
    <Frame
      title="Fit the line yourself"
      hint="Drag any delivery, or click an empty spot to add one. The line always minimises the total of the squared errors."
      onReset={() => {
        setPts(FIVE);
        setShow('lines');
      }}
      readout={
        <Readout
          items={[
            { label: 'Line', value: ok ? `ŷ = ${fmt(fit.b0, 2)} + ${fmt(fit.b1, 2)}x` : 'needs two x values', tone: 'signal' },
            { label: 'R²', value: fmt(fit.r2, 3) },
            { label: 'Sum of squared errors', value: fmt(fit.sse, 2) },
            { label: 'Points', value: pts.length },
          ]}
        />
      }
      footnote="With the lesson's five deliveries: each extra km adds about 3.1 minutes, and the line explains 98% of the variation. Add a point far to the right and off the line to see one point drag the whole fit."
    >
      <div className="pg-body has-side" style={{ marginTop: 0 }}>
        <div className="stock pg-sheet">
          <Scatter
            label="Delivery time against distance, with the least squares line"
            points={pts}
            onChange={setPts}
            onInteract={explore}
            addOnClick
            domainX={[0, 12]}
            domainY={[0, 60]}
            tickX={2}
            tickY={10}
            labelX="distance, km"
            labelY="minutes"
            under={(sx, sy) =>
              ok ? (
                <g aria-hidden="true">
                  {pts.map((p, i) => {
                    const yhat = fit.b0 + fit.b1 * p.x;
                    if (show === 'lines') return <line key={i} x1={sx(p.x)} x2={sx(p.x)} y1={sy(p.y)} y2={sy(yhat)} className="mark-signal" strokeWidth={1.5} strokeDasharray="3 3" />;
                    const side = Math.abs(sy(p.y) - sy(yhat));
                    return <rect key={i} x={sx(p.x)} y={Math.min(sy(p.y), sy(yhat))} width={side} height={side} fill="var(--color-accent-2)" opacity={0.14} stroke="var(--color-accent-2)" strokeWidth={1} />;
                  })}
                  <line x1={sx(0)} x2={sx(12)} y1={sy(fit.b0)} y2={sy(fit.b0 + fit.b1 * 12)} className="mark-ink" strokeWidth={2} />
                </g>
              ) : null
            }
          />
        </div>
        <div className="pg-controls">
          <Seg
            label="Show errors as"
            value={show}
            onChange={(v) => {
              explore();
              setShow(v);
            }}
            options={[
              { value: 'lines', label: 'Residuals' },
              { value: 'squares', label: 'Squares' },
            ]}
          />
          <p className="pg-note">Residual = actual − predicted. Least squares makes the total area of the squares as small as it can be.</p>
          <button
            type="button"
            className="btn btn--card btn--sm"
            disabled={pts.length <= 2}
            onClick={() => {
              explore();
              setPts((p) => p.slice(0, -1));
            }}
          >
            Remove the last point
          </button>
        </div>
      </div>
    </Frame>
  );
}
