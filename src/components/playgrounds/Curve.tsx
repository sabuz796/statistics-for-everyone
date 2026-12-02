import { scaleLinear } from 'd3';
import type { ReactNode } from 'react';
import { ticks } from './svg';

export type Shade = { from: number; to: number; tone: 'signal' | 'ink' | 'muted'; opacity?: number };

type Props = {
  pdf: (x: number) => number;
  xMin: number;
  xMax: number;
  tickStep: number;
  unit?: string;
  label: string;
  shades?: Shade[];
  markers?: { at: number; text: string; tone: 'signal' | 'ink' }[];
  height?: number;
  yMax?: number;
  children?: (x: (v: number) => number, y: (v: number) => number) => ReactNode;
  tickFormat?: (v: number) => string;
};

const W = 680;
const PAD = { l: 20, r: 20, t: 34, b: 40 };
const fills = { signal: 'var(--color-accent-2)', ink: 'var(--color-ink)', muted: 'var(--color-muted)' };

/** A smooth density curve with shaded areas and labelled markers. */
export function Curve({ pdf, xMin, xMax, tickStep, unit, label, shades = [], markers = [], height = 260, yMax, children, tickFormat = String }: Props) {
  const x = scaleLinear().domain([xMin, xMax]).range([PAD.l, W - PAD.r]);
  const N = 240;
  const xs = Array.from({ length: N + 1 }, (_, i) => xMin + ((xMax - xMin) * i) / N);
  const top = yMax ?? Math.max(...xs.map(pdf)) * 1.08;
  const y = scaleLinear().domain([0, top]).range([height - PAD.b, PAD.t]);
  const line = xs.map((v, i) => `${i ? 'L' : 'M'}${x(v).toFixed(1)},${y(pdf(v)).toFixed(1)}`).join('');
  const area = (a: number, b: number) => {
    const lo = Math.max(xMin, Math.min(a, b));
    const hi = Math.min(xMax, Math.max(a, b));
    if (hi <= lo) return '';
    const pts = Array.from({ length: 121 }, (_, i) => lo + ((hi - lo) * i) / 120);
    return `M${x(lo)},${y(0)}` + pts.map((v) => `L${x(v).toFixed(1)},${y(pdf(v)).toFixed(1)}`).join('') + `L${x(hi)},${y(0)}Z`;
  };
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="pg-svg" role="img" aria-label={label}>
      {shades.map((s, i) => (
        <path key={i} d={area(s.from, s.to)} fill={fills[s.tone]} opacity={s.opacity ?? 0.22} />
      ))}
      <path d={line} fill="none" stroke="var(--color-ink)" strokeWidth={2} />
      <g className="axis">
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} />
        {ticks(xMin, xMax, tickStep).map((t) => (
          <g key={t} transform={`translate(${x(t)},${y(0)})`}>
            <line y2={6} />
            <text y={22} textAnchor="middle">
              {tickFormat(t)}
            </text>
          </g>
        ))}
        {unit && (
          <text x={W - PAD.r} y={height - 2} textAnchor="end">
            {unit}
          </text>
        )}
      </g>
      {markers.map((m, i) =>
        m.at >= xMin && m.at <= xMax ? (
          <g key={i} transform={`translate(${x(m.at)},0)`}>
            <line y1={PAD.t - 8} y2={y(0)} className={m.tone === 'signal' ? 'mark-signal' : 'mark-ink'} strokeWidth={2} strokeDasharray={m.tone === 'signal' ? '5 4' : undefined} />
            <text y={PAD.t - 14 - i * 0} textAnchor={x(m.at) > W - 90 ? 'end' : x(m.at) < 90 ? 'start' : 'middle'} className={m.tone === 'signal' ? 'label-signal' : 'label-ink'}>
              {m.text}
            </text>
          </g>
        ) : null,
      )}
      {children?.((v) => x(v), (v) => y(v))}
    </svg>
  );
}
