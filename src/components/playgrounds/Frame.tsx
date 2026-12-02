import { MotionConfig } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { useCallback, useId, useRef, type ReactNode } from 'react';
import { explorePlayground } from '../../lib/progress';

/** Records the first real interaction with a playground inside a lesson, once. */
export function useExplore() {
  const done = useRef(false);
  return useCallback(() => {
    if (done.current || typeof window === 'undefined') return;
    done.current = true;
    const m = /\/topics\/([^/]+)/.exec(window.location.pathname);
    if (m) explorePlayground(m[1]);
  }, []);
}

type FrameProps = {
  title: string;
  hint: string;
  children: ReactNode;
  readout?: ReactNode;
  onReset?: () => void;
  footnote?: ReactNode;
};

export function Frame({ title, hint, children, readout, onReset, footnote }: FrameProps) {
  const id = useId();
  return (
    <MotionConfig reducedMotion="user">
      <section className="pg desk" aria-labelledby={id}>
        <header className="pg-head">
          <div>
            <h3 id={id} className="pg-title">
              {title}
            </h3>
            <p className="pg-hint">{hint}</p>
          </div>
          {onReset && (
            <button type="button" className="btn btn--card btn--sm" onClick={onReset}>
              <RotateCcw size={16} aria-hidden="true" />
              Reset
            </button>
          )}
        </header>
        <div className="pg-body">{children}</div>
        {readout && <div className="pg-readout">{readout}</div>}
        {footnote && <p className="pg-foot">{footnote}</p>}
      </section>
    </MotionConfig>
  );
}

export function Readout({ items }: { items: { label: string; value: ReactNode; tone?: 'signal' | 'ink' | 'muted' }[] }) {
  return (
    <dl className="pg-dl" aria-live="polite">
      {items.map((it) => (
        <div key={it.label} className={`pg-dl-item ${it.tone ? `is-${it.tone}` : ''}`}>
          <dt>{it.label}</dt>
          <dd className="fig">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
  disabled?: boolean;
};
export function Slider({ label, value, min, max, step = 1, onChange, format = String, disabled }: SliderProps) {
  const id = useId();
  return (
    <div className="pg-slider">
      <div className="pg-slider-row">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="fig">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        className="range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export function Seg<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="seg">
      {options.map((o) => (
        <button key={String(o.value)} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
