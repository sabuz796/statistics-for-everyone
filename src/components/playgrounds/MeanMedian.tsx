import { useState } from 'react';
import { motion } from 'motion/react';
import { Frame, Readout, useExplore } from './Frame';
import { DotLine } from './DotLine';
import { fmt, mean, median, modes } from '../../lib/stats';

const START = [22, 23, 24, 25, 26];

export default function MeanMedian({ compact = false }: { compact?: boolean }) {
  const [values, setValues] = useState(START);
  const explore = useExplore();
  const m = mean(values);
  const md = median(values);
  const mo = modes(values);
  const gap = m - md;

  const lost = () => {
    explore();
    setValues((v) => [...v.slice(0, -1), 95]);
  };
  const add = () => {
    explore();
    setValues((v) => (v.length < 9 ? [...v, 24] : v));
  };
  const remove = () => {
    explore();
    setValues((v) => (v.length > 2 ? v.slice(0, -1) : v));
  };

  const story =
    Math.abs(gap) < 1.5
      ? 'Mean and median agree. With no wild values, either one describes a typical delivery.'
      : Math.abs(gap) < 6
        ? 'The mean is starting to lean towards the long delivery. The median has not moved much.'
        : `The mean is ${fmt(Math.abs(gap), 1)} minutes from the median. No delivery took anywhere near ${fmt(m, 1)} minutes, so the median is the honest “typical”.`;

  return (
    <Frame
      title="Drag one delivery and watch the mean run"
      hint="Each dot is one QuickBite delivery time. Drag a dot, or focus it and use the arrow keys."
      onReset={() => setValues(START)}
      readout={
        <Readout
          items={[
            { label: 'Mean', value: `${fmt(m, 1)} min`, tone: 'signal' },
            { label: 'Median', value: `${fmt(md, 1)} min` },
            { label: 'Mode', value: mo.length ? mo.join(', ') : 'none' },
            { label: 'Deliveries', value: values.length },
          ]}
        />
      }
      footnote={compact ? undefined : story}
    >
      <div className="stock pg-sheet">
        <DotLine
          label="Delivery times in minutes"
          values={values}
          onChange={setValues}
          onInteract={explore}
          min={0}
          max={120}
          tickStep={20}
          unit="minutes"
          overlay={(x, base) => (
            <>
              <motion.g initial={false} animate={{ x: x(md) }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
                <line y1={22} y2={base} className="mark-ink" strokeWidth={1.5} />
                <text y={16} textAnchor="middle" className="label-ink">
                  median {fmt(md, 1)}
                </text>
              </motion.g>
              <motion.g initial={false} animate={{ x: x(m) }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
                <line y1={40} y2={base} className="mark-signal" strokeWidth={2} strokeDasharray="5 4" />
                <text y={34} textAnchor="middle" className="label-signal">
                  mean {fmt(m, 1)}
                </text>
              </motion.g>
            </>
          )}
        />
      </div>
      <div className="pg-list" role="group" aria-label="Change the data">
        <button type="button" className="btn btn--card btn--sm" onClick={lost} disabled={values[values.length - 1] === 95}>
          Send the last rider the wrong way
        </button>
        <button type="button" className="btn btn--card btn--sm" onClick={add} disabled={values.length >= 9}>
          Add a delivery
        </button>
        <button type="button" className="btn btn--card btn--sm" onClick={remove} disabled={values.length <= 2}>
          Remove one
        </button>
      </div>
    </Frame>
  );
}
