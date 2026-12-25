import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/cn';

const OPTIONS = [
  { to: '/login', label: 'Log in' },
  { to: '/signup', label: 'Sign up' },
];

/** Moves between the two pages. The white pill slides along with the card. */
export const AuthSwitch = ({ current, className }) => {
  const { state } = useLocation();
  return (
    <nav aria-label="Log in or sign up" className={cn('relative grid grid-cols-2 rounded-full bg-brand-200 p-1', className)}>
      <span
        aria-hidden
        className={cn(
          'absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-surface transition-transform duration-500 ease-in-out',
          current === '/signup' && 'translate-x-full',
        )}
      />
      {OPTIONS.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          state={state}
          aria-current={to === current ? 'page' : undefined}
          className={cn(
            'relative flex h-11 items-center justify-center rounded-full text-sm font-semibold transition-colors',
            to === current ? 'text-ink' : 'text-ink-soft hover:text-ink',
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
};
