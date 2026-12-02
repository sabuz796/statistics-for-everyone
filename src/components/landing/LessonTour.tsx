import { useState } from 'react';
import katex from 'katex';
import { Seg } from '../playgrounds/Frame';

type Stage = 'idea' | 'example' | 'formula' | 'check';
const STAGES: { value: Stage; label: string }[] = [
  { value: 'idea', label: 'The idea' },
  { value: 'example', label: 'The example' },
  { value: 'formula', label: 'The formula' },
  { value: 'check', label: 'The check' },
];

const formula = katex.renderToString(String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i`, { displayMode: true, throwOnError: false });

/** One real lesson, Mean, median and mode, shown a stage at a time. */
export default function LessonTour() {
  const [stage, setStage] = useState<Stage>('idea');
  return (
    <div className="tour">
      <Seg label="Lesson stage" value={stage} onChange={setStage} options={STAGES} />
      <div className="tour-sheet stock" aria-live="polite">
        {stage === 'idea' && (
          <>
            <p className="tour-kicker">Mean, median and mode</p>
            <p className="tour-big">Three ways to answer “what’s normal here?”</p>
            <p className="tour-text">The mean shares everything out equally. The median is the one in the middle of the queue. The mode is the most common value.</p>
          </>
        )}
        {stage === 'example' && (
          <>
            <p className="tour-kicker">Five deliveries, one lost rider</p>
            <table className="tour-table">
              <thead>
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">Minutes</th>
                  <th scope="col">Mean</th>
                  <th scope="col">Median</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Normal</th>
                  <td className="fig">22 23 24 25 26</td>
                  <td className="fig">24</td>
                  <td className="fig">24</td>
                </tr>
                <tr>
                  <th scope="row">One disaster</th>
                  <td className="fig">22 23 24 25 95</td>
                  <td className="fig">37.8</td>
                  <td className="fig">24</td>
                </tr>
              </tbody>
            </table>
            <p className="tour-text">Nobody waited 37.8 minutes. The median didn’t flinch.</p>
          </>
        )}
        {stage === 'formula' && (
          <>
            <p className="tour-kicker">Only after you know what it is for</p>
            <div className="tour-math" dangerouslySetInnerHTML={{ __html: formula }} />
            <p className="tour-text">Read it as: add up all n values, then divide by n. Every symbol gets a plain translation.</p>
          </>
        )}
        {stage === 'check' && (
          <>
            <p className="tour-kicker">A question, and why each answer is right or wrong</p>
            <p className="tour-big">House prices in a city have a long right tail. Which centre do you report?</p>
            <p className="tour-text">
              <strong>The median.</strong> A few mansions drag the mean up, so it describes almost nobody.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
