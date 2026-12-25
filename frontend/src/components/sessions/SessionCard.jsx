import { Link } from 'react-router-dom';
import { ClockIcon, LocationIcon, LockIcon, UsersIcon } from '../../icons';
import { formatShortDate } from '../../lib/dates';
import { formatSpots, formatTimeRange, getSessionDate, isPrivate, toPreview } from '../../lib/sessions';
import { cn } from '../../lib/cn';
import { CatPicture } from '../scenes/CatPicture';
import { SessionStatus } from './SessionRow';

/** Each session keeps the same one. */
const PICTURES = [
  { doing: 'friends', tone: 'bg-green-50' },
  { doing: 'book', tone: 'bg-brand-100' },
  { doing: 'write', tone: 'bg-sun-200' },
  { doing: 'lens', tone: 'bg-brand-100' },
];

const Line = ({ icon: Icon, children }) => (
  <p className="flex items-center gap-1.5">
    <Icon className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
    <span className="truncate">{children}</span>
  </p>
);

/** A session with a picture, for the few that deserve a closer look. Same privacy rule as SessionRow. */
export const SessionCard = ({ session, isHost = false }) => {
  const date = getSessionDate(session);
  const picture = PICTURES[Number(session.id) % PICTURES.length] ?? PICTURES[0];
  const isHidden = isPrivate(session) && !isHost;

  return (
    <li
      data-session
      className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-brand-600"
    >
      <div className={cn('flex h-28 items-center justify-center', picture.tone)}>
        <CatPicture doing={picture.doing} className="h-20" />
      </div>
      <div className="flex-1 p-4">
        <div className="mb-2 flex flex-wrap gap-2 empty:hidden">
          <SessionStatus session={session} />
        </div>
        <Link
          to={`/session/${session.id}`}
          state={{ preview: toPreview(session) }}
          className="line-clamp-2 break-words font-semibold transition-colors after:absolute after:inset-0 group-hover:text-brand-700"
        >
          {session.title}
        </Link>
        <div className="mt-1.5 space-y-1 text-sm text-ink-soft">
          <Line icon={ClockIcon}>
            {[
              date && formatShortDate(date).replace(/, \d{4}$/, ''),
              !isHidden && formatTimeRange(session.startTime, session.endTime),
            ]
              .filter(Boolean)
              .join(', ')}
          </Line>
          {isHidden ? (
            <Line icon={LockIcon}>Password needed</Line>
          ) : (
            <Line icon={LocationIcon}>{session.location || 'Place not set'}</Line>
          )}
          {!isHidden && <Line icon={UsersIcon}>{formatSpots(session)}</Line>}
        </div>
      </div>
    </li>
  );
};
