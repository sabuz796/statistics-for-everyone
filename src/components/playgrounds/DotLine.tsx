import { scaleLinear } from 'd3';
import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { nudge, ticks, useSvgPoint } from './svg';

export type DotLineProps = {
  values: number[];
  onChange: (values: number[]) => void;
  min: number;
  max: number;
  step?: number;
  tickStep: number;
  unit: string;
  label: string;
  /** Extra marks drawn in data coordinates: x scale and the baseline y are passed in. */
  overlay?: (x: (v: number) => number, base: number) => ReactNode;
  height?: number;
  onInteract?: () => void;
};

const W = 680;
const PAD = { l: 24, r: 24 };

/** Values as dots on a number line. Drag a dot, or focus it and use the arrow keys. */
export function DotLine({ values, onChange, min, max, step = 1, tickStep, unit, label, overlay, height = 210, onInteract }: DotLineProps) {
  const { ref, toSvg } = useSvgPoint();
  const [drag, setDrag] = useState<number | null>(null);
  const x = scaleLinear().domain([min, max]).range([PAD.l, W - PAD.r]);
  const base = height - 44;

  // stack dots that would overlap, lowest free level first, so every dot stays visible and grabbable
  const stackY: number[] = new Array(values.length);
  const placed: { px: number; level: number }[] = [];
  values
    .map((v, i) => ({ v, i }))
    .sort((a, b) => a.v - b.v || a.i - b.i)
    .forEach(({ v, i }) => {
      const px = x(v);
      let level = 0;
      while (placed.some((p) => p.level === level && Math.abs(p.px - px) < 19)) level++;
      placed.push({ px, level });
      stackY[i] = base - 14 - level * 20;
    });

  const set = (i: number, v: number) => {
    const snapped = Math.round(v / step) * step;
    const clamped = Math.min(max, Math.max(min, Number(snapped.toFixed(4))));
    if (clamped === values[i]) return;
    onInteract?.();
    onChange(values.map((old, j) => (j === i ? clamped : old)));
  };

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${height}`}
      className="pg-svg"
      role="group"
      aria-label={label}
      onPointerMove={(e) => drag !== null && set(drag, x.invert(toSvg(e).x))}
      onPointerUp={() => setDrag(null)}
      onPointerLeave={() => setDrag(null)}
    >
      <g className="axis">
        <line x1={PAD.l} x2={W - PAD.r} y1={base} y2={base} />
        {ticks(min, max, tickStep).map((t) => (
          <g key={t} transform={`translate(${x(t)},${base})`}>
            <line y2={6} />
            <text y={22} textAnchor="middle">
              {t}
            </text>
          </g>
        ))}
        <text x={W - PAD.r} y={base + 38} textAnchor="end">
          {unit}
        </text>
      </g>
      {overlay?.((v) => x(v), base)}
      {values.map((v, i) => (
        <motion.g
          key={i}
          className="handle"
          tabIndex={0}
          role="slider"
          aria-label={`Value ${i + 1}`}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={v}
          aria-valuetext={`${v} ${unit}`}
          initial={false}
          animate={{ x: x(v), y: stackY[i] }}
          transition={{ type: 'tween', duration: drag === i ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
          onPointerDown={(e) => {
            (e.target as Element).setPointerCapture?.(e.pointerId);
            setDrag(i);
          }}
          onKeyDown={(e) => {
            const nv = nudge(e, v, step, min, max);
            if (nv !== null) set(i, nv);
          }}
        >
          <circle r={18} fill="transparent" />
          <circle className="ring" r={9} fill="var(--color-cotton)" stroke="var(--color-ink)" strokeWidth={1.5} />
          <circle r={4.5} className="mark-ink" />
        </motion.g>
      ))}
    </svg>
  );
}
