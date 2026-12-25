import { Link } from 'react-router-dom';
import { ClockIcon, LocationIcon, LockIcon, UsersIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { MONTHS } from '../../lib/dates';
import { formatRelativeDay, formatSpots, formatTimeRange, getSessionDate, isPrivate, toPreview } from '../../lib/sessions';
import { Badge } from '../ui/Badge';

const TILE_TONES = {
  ACTIVE: 'bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white',
  SCHEDULED: 'bg-brand-100 text-brand-700 group-hover:bg-brand-600 group-hover:text-white',
};

/** Calendar-page style date. Its colour is the session's status. */
export const DateTile = ({ session, className, ...props }) => {
  const date = getSessionDate(session);
  return (
    <span
      aria-hidden
      {...props}
      className={cn(
        'flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg transition-colors duration-200',
        TILE_TONES[session.status] ?? 'bg-canvas text-ink-soft',
        className,
      )}
    >
      <span className="text-xs font-semibold">{date ? MONTHS[date.getMonth()].slice(0, 3) : 'Date'}</span>
      <span className="text-xl font-bold leading-6 tabular-nums">{date ? date.getDate() : '?'}</span>
    </span>
  );
};

/** Only says something when the status is worth knowing: scheduled sessions show how soon they are. */
export const SessionStatus = ({ session }) => {
  if (session.status === 'ACTIVE') return <Badge tone="green">Happening now</Badge>;
  if (session.status === 'COMPLETED') return <Badge>Finished</Badge>;
  if (session.status === 'TRASH' || session.status === 'DELETED') return <Badge tone="red">In trash</Badge>;
  const soon = formatRelativeDay(session);
  return soon ? <Badge tone="brand">{soon}</Badge> : null;
};

const Detail = ({ icon: Icon, children }) => (
  <span className="inline-flex min-w-0 items-center gap-1.5">
    <Icon className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
    <span className="truncate">{children}</span>
  </span>
);

/**
 * A study session in any list. The whole row opens the session.
 * Private sessions hide time and place unless `canSeeDetails` is set, for hosts and people who joined. `showHosting` adds a
 * label for lists that mix your sessions with other people's. Set `showHost` to false
 * where the host is already obvious.
 */
export const SessionRow = ({
  session,
  isHost = false,
  canSeeDetails = isHost,
  showHosting = false,
  showHost = !isHost,
  linked = true,
  action,
}) => {
  const hidden = isPrivate(session) && !canSeeDetails;
  const date = getSessionDate(session);

  return (
    <li data-session className={cn('relative flex gap-4 p-4 sm:px-5', linked && 'group transition-colors hover:bg-brand-50')}>
      <DateTile session={session} data-travels="date" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {linked ? (
            <Link
              to={`/session/${session.id}`}
              state={{ preview: toPreview(session) }}
              className="min-w-0 break-words font-semibold after:absolute after:inset-0"
            >
              {session.title}
            </Link>
          ) : (
            <span className="min-w-0 break-words font-semibold">{session.title}</span>
          )}
          <SessionStatus session={session} />
          {isPrivate(session) && <Badge icon={LockIcon}>Private</Badge>}
          {showHosting && <Badge>You are hosting</Badge>}
        </div>
        {date && (
          <span className="sr-only">{date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        )}
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
          {hidden ? (
            <span>Time and place are shown after you enter the password.</span>
          ) : (
            <>
              <Detail icon={ClockIcon}>{formatTimeRange(session.startTime, session.endTime)}</Detail>
              <Detail icon={LocationIcon}>{session.location || 'Place not set'}</Detail>
              <Detail icon={UsersIcon}>{formatSpots(session)}</Detail>
            </>
          )}
        </div>
        {((session.hostName && showHost) || session.tags?.length > 0) && (
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-faint">
            {session.hostName && showHost && <span>Hosted by {session.hostName}</span>}
            {session.tags?.length > 0 && <span className="break-words">{session.tags.join(', ')}</span>}
          </div>
        )}
      </div>
      {action && <div className="relative z-10 -mr-2 self-start">{action}</div>}
    </li>
  );
};
