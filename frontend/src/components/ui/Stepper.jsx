import { CheckIcon } from '../../icons';
import { cn } from '../../lib/cn';

/**
 * Numbered steps on a line that fills as you go. Done steps can be opened again; `openAll`
 * allows any of them, for forms that are already filled in.
 */
export const Stepper = ({ labels, step, onStep, openAll = false, className }) => {
  const share = 100 / labels.length;
  return (
    <ol
      className={cn('stepper relative grid', className)}
      style={{ gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))` }}
    >
      <li aria-hidden className="stepper-line" style={{ left: `${share / 2}%`, right: `${share / 2}%` }}>
        <span style={{ transform: `scaleX(${step / (labels.length - 1)})` }} />
      </li>
      {labels.map((label, index) => {
        const isCurrent = index === step;
        const isDone = index < step;
        return (
          <li key={label} className="relative">
            <button
              type="button"
              aria-current={isCurrent ? 'step' : undefined}
              disabled={!openAll && index > step + 1}
              onClick={() => onStep(index)}
              className="group flex w-full flex-col items-center gap-1 rounded-lg pb-0.5 text-sm font-semibold disabled:cursor-default"
            >
              <span
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full border-2 tabular-nums transition-colors duration-300',
                  isCurrent && 'border-sun-400 bg-sun-400 text-ink',
                  isDone && 'border-brand-600 bg-brand-600 text-white group-hover:border-brand-700 group-hover:bg-brand-700',
                  !isCurrent && !isDone && 'border-brand-200 bg-surface text-ink-soft group-enabled:group-hover:border-brand-600',
                )}
              >
                {isDone ? <CheckIcon className="h-4 w-4" aria-hidden /> : index + 1}
              </span>
              <span className={isCurrent ? 'text-ink' : 'text-ink-soft'}>
                {label}
                {isDone && <span className="sr-only">, done</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
};
