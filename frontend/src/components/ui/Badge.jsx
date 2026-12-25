import { cn } from '../../lib/cn';

const TONES = {
  neutral: 'bg-canvas text-ink-soft',
  brand: 'bg-brand-50 text-brand-700',
  green: 'bg-green-50 text-green-600',
  amber: 'bg-amber-50 text-amber-600',
  red: 'bg-red-50 text-red-600',
};

export const Badge = ({ tone = 'neutral', icon: Icon, className, children }) => (
  <span
    className={cn(
      'inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold',
      TONES[tone],
      className,
    )}
  >
    {Icon && <Icon className="h-3 w-3" aria-hidden />}
    {children}
  </span>
);
