import { cloneElement, useId, useState } from 'react';
import { EyeIcon, EyeOffIcon } from '../../icons';
import { cn } from '../../lib/cn';

/**
 * Label, hint and error around a single control.
 * Wires up id, aria-describedby and aria-invalid on the child for you.
 */
export const Field = ({ label, hint, error, optional = false, aside, className, children }) => {
  const autoId = useId();
  const id = children.props.id || autoId;
  const messageId = `${id}-message`;
  const message = error || hint;

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
          {optional && <span className="font-normal text-ink-faint"> (optional)</span>}
        </label>
        {aside && <span className="text-xs tabular-nums text-ink-faint">{aside}</span>}
      </div>
      {cloneElement(children, {
        id,
        'aria-describedby': message ? messageId : undefined,
        'aria-invalid': error ? true : undefined,
      })}
      {message && (
        <p id={messageId} className={cn('mt-1.5 text-sm', error ? 'text-red-600' : 'text-ink-faint')}>
          {message}
        </p>
      )}
    </div>
  );
};

export const Input = ({ className, type = 'text', ...props }) => (
  <input type={type} className={cn('control h-11', className)} {...props} />
);

export const Textarea = ({ className, rows = 4, ...props }) => (
  <textarea rows={rows} className={cn('control resize-y rounded-xl py-2.5', className)} {...props} />
);

export const PasswordInput = ({ className, ...props }) => {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOffIcon : EyeIcon;

  return (
    <div className="relative">
      <input type={visible ? 'text' : 'password'} className={cn('control h-11 pr-12', className)} {...props} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-full text-ink-faint transition-colors hover:text-ink"
      >
        <Icon className="h-5 w-5" aria-hidden />
      </button>
    </div>
  );
};
