import { useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { recordQuiz } from '../../lib/progress';

export type QuizQuestion = { q: string; options: { text: string; correct: boolean; why: string }[] };

/** Answer each question once; every option explains itself, right or wrong. */
export default function Quiz({ slug, questions }: { slug: string; questions: QuizQuestion[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null));
  const [result, setResult] = useState<{ correct: number; gained: number } | null>(null);
  const answered = picked.filter((p) => p !== null).length;

  const choose = (qi: number, oi: number) => {
    if (picked[qi] !== null) return;
    const next = picked.map((p, i) => (i === qi ? oi : p));
    setPicked(next);
    if (next.every((p) => p !== null)) {
      const correct = next.filter((p, i) => questions[i].options[p as number].correct).length;
      const gained = recordQuiz(slug, correct, questions.length);
      setResult({ correct, gained });
    }
  };
  const retry = () => {
    setPicked(questions.map(() => null));
    setResult(null);
  };

  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <h2 id="quiz-title" className="quiz-title">
        Check yourself
      </h2>
      <p className="quiz-sub">
        {questions.length} quick {questions.length === 1 ? 'question' : 'questions'}. Pick an answer to see why it is right or wrong.
      </p>
      <ol className="quiz-list">
        {questions.map((q, qi) => {
          const p = picked[qi];
          const right = p !== null && q.options[p].correct;
          const correctIndex = q.options.findIndex((o) => o.correct);
          return (
            <li key={qi} className="quiz-item">
              <fieldset>
                <legend className="quiz-q">{q.q}</legend>
                <div className="quiz-options">
                  {q.options.map((o, oi) => {
                    const state = p === null ? '' : oi === correctIndex ? 'is-right' : oi === p ? 'is-wrong' : 'is-dim';
                    return (
                      <button
                        key={oi}
                        type="button"
                        className={`quiz-option ${state}`}
                        aria-pressed={p === oi}
                        disabled={p !== null}
                        onClick={() => choose(qi, oi)}
                      >
                        <span className="quiz-mark" aria-hidden="true">
                          {state === 'is-right' ? <Check size={16} /> : state === 'is-wrong' ? <X size={16} /> : String.fromCharCode(65 + oi)}
                        </span>
                        <span>{o.text}</span>
                      </button>
                    );
                  })}
                </div>
                {p !== null && (
                  <div className="quiz-feedback" role="status">
                    <p>
                      <strong>{right ? 'Right.' : 'Not quite.'}</strong> {q.options[p].why.replace(/^Right\.\s*/, '')}
                    </p>
                    {!right && (
                      <p className="quiz-correct">
                        <strong>The answer is {String.fromCharCode(65 + correctIndex)}.</strong> {q.options[correctIndex].why.replace(/^Right\.\s*/, '')}
                      </p>
                    )}
                  </div>
                )}
              </fieldset>
            </li>
          );
        })}
      </ol>
      <div className="quiz-foot" aria-live="polite">
        {result ? (
          <>
            <p>
              <span className="fig">
                {result.correct} of {questions.length}
              </span>{' '}
              right.{' '}
              {result.gained > 0
                ? `+${result.gained} XP.`
                : result.correct === questions.length
                  ? 'Same as your best, so no new XP.'
                  : 'Every wrong answer above says what to reread.'}
            </p>
            <button type="button" className="btn btn--card btn--sm" onClick={retry}>
              <RotateCcw size={16} aria-hidden="true" />
              Try again
            </button>
          </>
        ) : (
          <p className="quiz-progress">
            {answered} of {questions.length} answered
          </p>
        )}
      </div>
    </section>
  );
}
