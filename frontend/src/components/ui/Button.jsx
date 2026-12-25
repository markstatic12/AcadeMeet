import { Link } from 'react-router-dom';
import { SpinnerIcon } from '../../icons';
import { cn } from '../../lib/cn';
import './hoverFill.css';

const VARIANTS = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  secondary: 'border border-control bg-surface text-ink hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700',
  ghost: 'text-ink-soft hover:bg-brand-50 hover:text-brand-700',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

const SIZES = {
  sm: 'h-10 px-4',
  md: 'h-11 px-5',
};

/** Pass `to` to render a router link that looks like a button. */
export const Button = ({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loading = false,
  disabled = false,
  type = 'button',
  to,
  className,
  children,
  ...props
}) => {
  const classes = cn(
    'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
  const content = (
    <>
      {loading ? <SpinnerIcon className="h-4 w-4 animate-spin" aria-hidden /> : Icon && <Icon className="h-4 w-4" aria-hidden />}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={classes} {...props}>
      {content}
    </button>
  );
};

/** Icon-only button. `label` is required: it is what screen readers and tooltips show. */
export const IconButton = ({ icon: Icon, label, className, children, type = 'button', ...props }) => (
  <button
    type={type}
    aria-label={label}
    title={label}
    className={cn(
      'relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-brand-50 hover:text-ink',
      className,
    )}
    {...props}
  >
    <Icon className="h-5 w-5" aria-hidden />
    {children}
  </button>
);
