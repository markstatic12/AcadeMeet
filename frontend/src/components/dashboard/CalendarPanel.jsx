import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { formatShortDate, fromISO, todayISO } from '../../lib/dates';
import { formatTimeRange, isPrivate, toPreview } from '../../lib/sessions';
import { useSessionCalendar } from '../../services/DashboardLogic';
import { MonthCalendar } from '../ui/MonthCalendar';
import { ErrorState } from '../ui/States';
import { Swap } from '../ui/Swap';

/** The first one is filled in, as the next thing to go to. */
const AgendaCard = ({ session, isFirst, userId }) => {
  const isHidden = isPrivate(session) && session.createdBy?.id !== userId;
  return (
    <li
      className={cn(
        'relative rounded-lg px-4 py-3 transition-colors',
        isFirst ? 'bg-brand-600 text-white hover:bg-brand-700' : 'bg-surface hover:bg-brand-50',
      )}
    >
      <Link
        to={`/session/${session.id}`}
        state={{ preview: toPreview(session) }}
        className={cn(
          'line-clamp-2 break-words text-sm font-semibold after:absolute after:inset-0',
          isFirst && 'focus-visible:outline-white',
        )}
      >
        {session.title}
      </Link>
      <p className={cn('mt-0.5 truncate text-sm', isFirst ? 'text-brand-100' : 'text-ink-soft')}>
        {isHidden
          ? 'Password needed'
          : [formatTimeRange(session.startTime, session.endTime), session.location].filter(Boolean).join(', ')}
      </p>
    </li>
  );
};

/** Month view with the chosen day's sessions listed underneath. */
export const CalendarPanel = ({ sessions, userId }) => {
  const { month, setMonth, day, setDay, countFor, agenda } = useSessionCalendar(sessions);
  const dayName = day === todayISO() ? 'Today' : formatShortDate(fromISO(day));

  return (
    <section aria-label="Calendar">
      <div className="rounded-xl bg-surface p-3">
        <MonthCalendar month={month} onMonthChange={setMonth} selected={day} onSelect={setDay} countFor={countFor} />
      </div>
      <div className="mt-4" aria-live="polite">
        <h2 className="mb-2 px-1 font-semibold">{dayName}</h2>
        <Swap id={day}>
          {agenda.status === 'error' ? (
            <ErrorState onRetry={agenda.reload} />
          ) : agenda.data.length > 0 ? (
            <ul className="space-y-2">
              {agenda.data.map((session, index) => (
                <AgendaCard key={session.id} session={session} isFirst={index === 0} userId={userId} />
              ))}
            </ul>
          ) : (
            <p className="px-1 text-sm text-ink-soft">
              {agenda.status === 'loading' ? 'Loading sessions' : 'No sessions on this day.'}
            </p>
          )}
        </Swap>
      </div>
    </section>
  );
};
