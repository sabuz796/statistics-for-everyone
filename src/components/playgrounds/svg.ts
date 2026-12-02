import { useCallback, useRef } from 'react';

/** Converts a pointer event to the SVG's own viewBox coordinates. */
export function useSvgPoint() {
  const ref = useRef<SVGSVGElement>(null);
  const toSvg = useCallback((e: { clientX: number; clientY: number }) => {
    const svg = ref.current;
    if (!svg) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }, []);
  return { ref, toSvg };
}

/** Arrow keys nudge a value: one step, or five with Shift. Returns the new value or null. */
export function nudge(e: React.KeyboardEvent, value: number, step: number, min: number, max: number) {
  const big = e.shiftKey ? 5 : 1;
  let v: number | null = null;
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') v = value + step * big;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') v = value - step * big;
  if (e.key === 'Home') v = min;
  if (e.key === 'End') v = max;
  if (v === null) return null;
  e.preventDefault();
  return Math.min(max, Math.max(min, v));
}

export const ticks = (lo: number, hi: number, step: number) => {
  const out: number[] = [];
  for (let t = Math.ceil(lo / step) * step; t <= hi + 1e-9; t += step) out.push(Number(t.toFixed(6)));
  return out;
};
