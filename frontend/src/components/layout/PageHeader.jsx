import { useEffect } from 'react';
import { ArrowLeftIcon } from '../../icons';

export const BackButton = ({ onClick, label = 'Back' }) => (
  <button
    type="button"
    onClick={onClick}
    className="-ml-3 mb-2 inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold text-ink-soft transition-colors hover:bg-brand-100 hover:text-brand-700"
  >
    <ArrowLeftIcon className="h-4 w-4" aria-hidden />
    {label}
  </button>
);

/** Page title, optional way back, and the page's main action. Also sets the tab title. */
export const PageHeader = ({ title, description, back, actions }) => {
  useEffect(() => {
    document.title = `${title} · AcadeMeet`;
  }, [title]);

  return (
    <header className="mb-6">
      {back && <BackButton {...back} />}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="break-words text-2xl font-bold sm:text-3xl">{title}</h1>
          {description && <p className="mt-1 text-ink-soft">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
      </div>
    </header>
  );
};
