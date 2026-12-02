import { scaleLinear } from 'd3';
import { useState, type ReactNode } from 'react';
import { nudge, ticks, useSvgPoint } from './svg';

export type Pt = { x: number; y: number };
type Props = {
  points: Pt[];
  onChange?: (pts: Pt[]) => void;
  onInteract?: () => void;
  domainX: [number, number];
  domainY: [number, number];
  tickX: number;
  tickY: number;
  labelX: string;
  labelY: string;
  label: string;
  draggable?: boolean;
  addOnClick?: boolean;
  maxPoints?: number;
  overlay?: (sx: (v: number) => number, sy: (v: number) => number) => ReactNode;
  under?: (sx: (v: number) => number, sy: (v: number) => number) => ReactNode;
};

const W = 680;
const H = 380;
const PAD = { l: 52, r: 20, t: 32, b: 48 };

/** A scatter plot whose points you can drag, nudge with the keyboard, or add by clicking. */
export function Scatter({ points, onChange, onInteract, domainX, domainY, tickX, tickY, labelX, labelY, label, draggable = true, addOnClick = false, maxPoints = 14, overlay, under }: Props) {
  const { ref, toSvg } = useSvgPoint();
  const [drag, setDrag] = useState<number | null>(null);
  const sx = scaleLinear().domain(domainX).range([PAD.l, W - PAD.r]);
  const sy = scaleLinear().domain(domainY).range([H - PAD.b, PAD.t]);
  const clampX = (v: number) => Math.min(domainX[1], Math.max(domainX[0], Number(v.toFixed(1))));
  const clampY = (v: number) => Math.min(domainY[1], Math.max(domainY[0], Number(v.toFixed(1))));

  const move = (i: number, p: Pt) => {
    onInteract?.();
    onChange?.(points.map((o, j) => (j === i ? p : o)));
  };

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      className="pg-svg"
      role="group"
      aria-label={label}
      onPointerMove={(e) => {
        if (drag === null) return;
        const p = toSvg(e);
        move(drag, { x: clampX(sx.invert(p.x)), y: clampY(sy.invert(p.y)) });
      }}
      onPointerUp={() => setDrag(null)}
      onPointerLeave={() => setDrag(null)}
      onClick={(e) => {
        if (!addOnClick || drag !== null || points.length >= maxPoints) return;
        if ((e.target as Element).closest('.handle')) return;
        const p = toSvg(e);
        if (p.x < PAD.l || p.x > W - PAD.r || p.y < PAD.t || p.y > H - PAD.b) return;
        onInteract?.();
        onChange?.([...points, { x: clampX(sx.invert(p.x)), y: clampY(sy.invert(p.y)) }]);
      }}
    >
      <g className="grid">
        {ticks(domainY[0], domainY[1], tickY).map((t) => (
          <line key={t} x1={PAD.l} x2={W - PAD.r} y1={sy(t)} y2={sy(t)} />
        ))}
      </g>
      <g className="axis">
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} />
        {ticks(domainX[0], domainX[1], tickX).map((t) => (
          <text key={t} x={sx(t)} y={H - PAD.b + 20} textAnchor="middle">
            {t}
          </text>
        ))}
        {ticks(domainY[0], domainY[1], tickY).map((t) => (
          <text key={t} x={PAD.l - 10} y={sy(t) + 4} textAnchor="end">
            {t}
          </text>
        ))}
        <text x={W - PAD.r} y={H - 6} textAnchor="end">
          {labelX}
        </text>
        <text x={PAD.l - 10} y={PAD.t - 16} textAnchor="start">
          {labelY}
        </text>
      </g>
      {under?.(sx, sy)}
      {points.map((p, i) => (
        <g
          key={i}
          className={draggable ? 'handle' : undefined}
          transform={`translate(${sx(p.x)},${sy(p.y)})`}
          tabIndex={draggable ? 0 : undefined}
          role={draggable ? 'button' : undefined}
          aria-label={draggable ? `Point ${i + 1}: ${p.x}, ${p.y}. Arrow keys move it.` : undefined}
          onPointerDown={(e) => {
            if (!draggable) return;
            (e.target as Element).setPointerCapture?.(e.pointerId);
            setDrag(i);
          }}
          onKeyDown={(e) => {
            if (!draggable) return;
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              const nv = nudge(e, p.x, (domainX[1] - domainX[0]) / 50, domainX[0], domainX[1]);
              if (nv !== null) move(i, { ...p, x: clampX(nv) });
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
              const nv = nudge(e, p.y, (domainY[1] - domainY[0]) / 50, domainY[0], domainY[1]);
              if (nv !== null) move(i, { ...p, y: clampY(nv) });
            }
          }}
        >
          {draggable && <circle r={16} fill="transparent" />}
          <circle className="ring" r={draggable ? 8 : 4} fill={draggable ? 'var(--color-cotton)' : 'var(--color-ink)'} stroke="var(--color-ink)" strokeWidth={1.5} opacity={draggable ? 1 : 0.75} />
          {draggable && <circle r={4} className="mark-ink" />}
        </g>
      ))}
      {overlay?.(sx, sy)}
    </svg>
  );
}
