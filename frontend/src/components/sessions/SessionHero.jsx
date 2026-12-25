import { useEffect } from 'react';
import { LockIcon } from '../../icons';
import { isPrivate } from '../../lib/sessions';
import { BackButton } from '../layout/PageHeader';
import { Badge } from '../ui/Badge';
import { DateTile, SessionStatus } from './SessionRow';

/**
 * Top of a session's screen. Its date travels here from the list it was opened in.
 * `session` may be only a preview, with just a title and a day.
 */
export const SessionHero = ({ session, onBack, isGoing = false, description, children }) => {
  const title = session?.title || 'Session';

  useEffect(() => {
    document.title = `${title} · AcadeMeet`;
  }, [title]);

  return (
    <header className="mb-6">
      <BackButton onClick={onBack} />
      <div className="relative rounded-2xl border border-line bg-surface">
        <div className="relative flex flex-col gap-4 rounded-2xl bg-surface p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-4">
            {session && <DateTile session={session} data-lands="date" />}
            <div className="min-w-0">
              <h1 className="break-words text-2xl font-bold">{title}</h1>
              {session && (
                <div className="mt-2 flex flex-wrap gap-2 empty:hidden">
                  <SessionStatus session={session} />
                  {isPrivate(session) && <Badge icon={LockIcon}>Private</Badge>}
                  {isGoing && <Badge tone="green">You're going</Badge>}
                </div>
              )}
              {description && <p className="mt-2 text-ink-soft">{description}</p>}
            </div>
          </div>
          {children && <div className="flex shrink-0 flex-wrap gap-2 empty:hidden">{children}</div>}
        </div>
      </div>
    </header>
  );
};
