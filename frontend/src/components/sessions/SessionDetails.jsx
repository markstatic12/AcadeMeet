import { Link } from 'react-router-dom';
import {
  CalendarIcon,
  ChevronRightIcon,
  ClockIcon,
  ExternalLinkIcon,
  GlobeIcon,
  LocationIcon,
  LockIcon,
  UserIcon,
  UsersIcon,
} from '../../icons';
import { formatLongDate } from '../../lib/dates';
import { formatSpots, formatTimeRange, getSessionDate, isPrivate } from '../../lib/sessions';
import { isValidHttpUrl } from '../../utils/urlValidator';
import { Panel } from '../ui/Panel';

const Row = ({ icon: Icon, label, children }) => (
  <div className="flex gap-3 px-4 py-3">
    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
    <div className="min-w-0 flex-1">
      <dt className="text-xs text-ink-faint">{label}</dt>
      <dd className="break-words text-sm font-semibold">{children}</dd>
    </div>
  </div>
);

/** When, where, who and how open the session is. */
export const SessionDetails = ({ session, onShowParticipants }) => {
  const date = getSessionDate(session);
  const host = session.createdBy;

  return (
    <Panel as="dl" className="divide-y divide-line">
      <Row icon={CalendarIcon} label="Date">
        {date ? formatLongDate(date) : 'Not set yet'}
      </Row>
      <Row icon={ClockIcon} label="Time">
        {formatTimeRange(session.startTime, session.endTime)}
      </Row>
      <Row icon={LocationIcon} label="Place">
        {isValidHttpUrl(session.location) ? (
          <a
            href={session.location}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-brand-600 underline-offset-4 hover:underline"
          >
            <span className="break-all">{session.location}</span>
            <ExternalLinkIcon className="h-4 w-4 shrink-0" aria-hidden />
          </a>
        ) : (
          session.location || 'Not set yet'
        )}
      </Row>
      <Row icon={UserIcon} label="Host">
        {host?.id ? (
          <Link to={`/user/${host.id}`} className="text-brand-600 underline-offset-4 hover:underline">
            {host.name}
          </Link>
        ) : (
          host?.name || session.hostName || 'Unknown'
        )}
      </Row>
      <div className="relative transition-colors hover:bg-canvas">
        <Row icon={UsersIcon} label="Who's going">
          <button
            type="button"
            onClick={onShowParticipants}
            className="flex w-full items-center justify-between text-left after:absolute after:inset-0"
          >
            {formatSpots(session)}
            <ChevronRightIcon className="h-4 w-4 text-ink-faint" aria-hidden />
          </button>
        </Row>
      </div>
      <Row icon={isPrivate(session) ? LockIcon : GlobeIcon} label="Who can join">
        {isPrivate(session) ? 'People with the password' : 'Any AcadeMeet student'}
      </Row>
    </Panel>
  );
};
