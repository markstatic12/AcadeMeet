import { ErrorIcon, InfoIcon, LockIcon } from '../../icons';
import { cn } from '../../lib/cn';

const TONES = {
  info: { icon: InfoIcon, classes: 'bg-brand-50 text-ink' },
  private: { icon: LockIcon, classes: 'bg-brand-50 text-ink' },
  error: { icon: ErrorIcon, classes: 'bg-red-50 text-red-600' },
};

/** Inline message that belongs to the content around it. */
export const Notice = ({ tone = 'info', className, children }) => {
  const { icon: Icon, classes } = TONES[tone];
  return (
    <div
      role={tone === 'error' ? 'alert' : undefined}
      className={cn('flex gap-2.5 rounded-lg px-4 py-2.5 text-sm', classes, className)}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div className="min-w-0">{children}</div>
    </div>
  );
};
