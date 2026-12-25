import { CatPicture } from '../scenes/CatPicture';
import { Button } from './Button';

/** What will appear here, and how to make that happen. `cat` is what the cat is doing; see CatPicture. */
export const EmptyState = ({ cat = 'book', title, description, action }) => (
  <div className="flex flex-col items-center px-6 py-9 text-center">
    <CatPicture doing={cat} className="mb-4 h-24" />
    <p className="text-lg font-semibold">{title}</p>
    {description && <p className="mt-1 max-w-sm text-sm text-ink-soft">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const ErrorState = ({ title = "This didn't load", description, onRetry }) => (
  <div role="alert" className="flex flex-col items-center px-6 py-9 text-center">
    <CatPicture doing="box" className="mb-4 h-20" />
    <p className="font-semibold">{title}</p>
    {description && <p className="mt-1 max-w-sm text-sm text-ink-soft">{description}</p>}
    {onRetry && (
      <Button variant="secondary" size="sm" className="mt-5" onClick={onRetry}>
        Try again
      </Button>
    )}
  </div>
);

/** Still placeholder rows in the shape of the list that is loading. */
export const ListSkeleton = ({ rows = 3, label = 'Loading' }) => (
  <div role="status" aria-label={label} className="divide-y divide-line">
    {Array.from({ length: rows }, (_, i) => (
      <div key={i} className="flex items-center gap-4 px-4 py-4 sm:px-5">
        <div className="h-14 w-14 shrink-0 rounded-lg bg-brand-50" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-1/2 rounded-full bg-brand-100" />
          <div className="h-3 w-3/4 rounded-full bg-brand-50" />
        </div>
      </div>
    ))}
  </div>
);
