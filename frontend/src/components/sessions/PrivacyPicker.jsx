import { GlobeIcon, LockIcon } from '../../icons';
import { cn } from '../../lib/cn';

const OPTIONS = [
  {
    value: 'PUBLIC',
    label: 'Public',
    icon: GlobeIcon,
    description: 'Any AcadeMeet student can see the details and join.',
  },
  {
    value: 'PRIVATE',
    label: 'Private',
    icon: LockIcon,
    description: 'Only people with your password see the time and place, or can join.',
  },
];

export const PrivacyPicker = ({ value, onChange, error }) => (
  <fieldset aria-describedby={error ? 'privacy-error' : undefined}>
    <legend className="sr-only">Who can join?</legend>
    <div className="grid gap-3 sm:grid-cols-2">
      {OPTIONS.map(({ value: option, label, icon: Icon, description }) => {
        const checked = value === option;
        return (
          <label
            key={option}
            className={cn(
              'flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-400',
              checked ? 'border-brand-600 bg-brand-50' : 'border-control hover:border-ink-soft',
              error && !checked && 'border-red-600',
            )}
          >
            <input
              type="radio"
              name="sessionPrivacy"
              value={option}
              checked={checked}
              aria-invalid={error ? true : undefined}
              onChange={() => onChange(option)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600 outline-none"
            />
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 font-semibold">
                {label}
                <Icon className="h-4 w-4 text-ink-faint" aria-hidden />
              </span>
              <span className="mt-0.5 block text-sm text-ink-soft">{description}</span>
            </span>
          </label>
        );
      })}
    </div>
    {error && (
      <p id="privacy-error" className="mt-1.5 text-sm text-red-600">
        {error}
      </p>
    )}
  </fieldset>
);
