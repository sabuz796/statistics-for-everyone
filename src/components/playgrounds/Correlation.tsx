import { useMemo, useState } from 'react';
import { Frame, Readout, Seg, Slider, useExplore } from './Frame';
import { Scatter, type Pt } from './Scatter';
import { covariance, fmt, pearson, randNormal, rng } from '../../lib/stats';

const FIVE: Pt[] = [
  { x: 1, y: 15 },
  { x: 2, y: 18 },
  { x: 3, y: 20 },
  { x: 4, y: 25 },
  { x: 5, y: 27 },
];

function cloud(rho: number, seed: number): Pt[] {
  const r = rng(seed);
  return Array.from({ length: 40 }, () => {
    const a = randNormal(r);
    const b = randNormal(r);
    const zx = a;
    const zy = rho * a + Math.sqrt(1 - rho * rho) * b;
    return { x: Number((5 + 1.6 * zx).toFixed(2)), y: Number((25 + 6 * zy).toFixed(2)) };
  });
}

function describe(r: number) {
  const a = Math.abs(r);
  const dir = r > 0 ? 'positive' : 'negative';
  if (!Number.isFinite(r)) return 'Spread the points out so r can be computed.';
  if (a < 0.1) return 'Next to no straight-line relationship.';
  if (a < 0.4) return `A weak ${dir} relationship.`;
  if (a < 0.7) return `A moderate ${dir} relationship.`;
  return `A strong ${dir} relationship. Strong is still not proof that one causes the other.`;
}

export default function Correlation() {
  const [mode, setMode] = useState<'five' | 'cloud'>('five');
  const [five, setFive] = useState(FIVE);
  const [rho, setRho] = useState(0.6);
  const [seed, setSeed] = useState(7);
  const explore = useExplore();
  const pts = useMemo(() => (mode === 'five' ? five : cloud(rho, seed)), [mode, five, rho, seed]);
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const r = pearson(xs, ys);

  return (
    <Frame
      title="Distance and delivery time"
      hint={mode === 'five' ? 'Five deliveries from the lesson. Drag one point far from the others and watch r react.' : 'Forty simulated deliveries. Set the true correlation, then draw a fresh sample.'}
      onReset={() => {
        setFive(FIVE);
        setRho(0.6);
        setSeed(7);
      }}
      readout={
        <Readout
          items={[
            { label: 'Correlation r', value: fmt(r, 2), tone: 'signal' },
            { label: 'Covariance', value: fmt(covariance(xs, ys), 2) },
            { label: 'Points', value: pts.length },
          ]}
        />
      }
      footnote={describe(r)}
    >
      <div className="flex flex-wrap gap-3 items-center">
        <Seg
          label="Data"
          value={mode}
          onChange={(v) => {
            explore();
            setMode(v);
          }}
          options={[
            { value: 'five', label: 'Five real deliveries' },
            { value: 'cloud', label: 'Forty simulated' },
          ]}
        />
      </div>
      <div className="pg-body has-side" style={{ marginTop: 0 }}>
        <div className="stock pg-sheet">
          <Scatter
            label="Scatter plot of distance against delivery time"
            points={pts}
            onChange={setFive}
            onInteract={explore}
            draggable={mode === 'five'}
            domainX={[0, 10]}
            domainY={[0, 50]}
            tickX={1}
            tickY={10}
            labelX="distance, km"
            labelY="minutes"
          />
        </div>
        <div className="pg-controls">
          {mode === 'cloud' ? (
            <>
              <Slider
                label="True correlation"
                value={rho}
                min={-1}
                max={1}
                step={0.05}
                onChange={(v) => {
                  explore();
                  setRho(v);
                }}
                format={(v) => fmt(v, 2)}
              />
              <button
                type="button"
                className="btn btn--card btn--sm"
                onClick={() => {
                  explore();
                  setSeed((s) => s + 1);
                }}
              >
                Draw a new sample
              </button>
              <p className="pg-note">Each sample’s r wobbles around the true value. That wobble is why Part 5 tests a correlation before trusting it.</p>
            </>
          ) : (
            <p className="pg-note">The lesson's five points give r = 0.99. One point dragged to the far corner can swing r a long way: correlation is sensitive to outliers.</p>
          )}
        </div>
      </div>
    </Frame>
  );
}
