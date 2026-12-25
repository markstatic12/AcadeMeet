import { useId } from 'react';
import { cn } from '../../lib/cn';

/**
 * One choice from a short list, all visible at once. Use Select for long lists.
 * Real radio buttons underneath, so arrow keys work. `options` are `{ value, label, name }`;
 * when an option has a `name`, it is spelled out beside the label once chosen. Errors use
 * the same spot, so showing one never moves the form. `oneRow` keeps a few short options on one line.
 */
export const ChoiceChips = ({ label, oneRow = false, options, value, onChange, error }) => {
  const id = useId();
  const chosen = options.find((option) => option.value === value);

  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 flex w-full items-baseline justify-between gap-3 text-sm font-semibold">
        {label}
        {error ? (
          <span className="font-normal text-red-600">{error}</span>
        ) : (
          chosen?.name && <span className="font-normal text-ink-soft">{chosen.name}</span>
        )}
      </legend>
      <div className={oneRow ? 'grid auto-cols-fr grid-flow-col gap-2' : 'flex flex-wrap gap-2'}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'flex h-11 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border text-sm transition-colors',
              'focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-600',
              oneRow ? 'px-1' : 'px-3',
              option.value === value
                ? 'border-ink bg-ink font-semibold text-white'
                : cn('bg-surface hover:border-ink-soft hover:bg-canvas', error ? 'border-red-600' : 'border-control'),
            )}
          >
            <input
              type="radio"
              name={id}
              value={option.value}
              checked={option.value === value}
              aria-label={option.name ? `${option.label}, ${option.name}` : undefined}
              aria-invalid={error ? true : undefined}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
};
