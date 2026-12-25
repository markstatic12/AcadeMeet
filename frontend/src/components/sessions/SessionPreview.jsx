import { LockIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { formatShortDate } from '../../lib/dates';
import { formatTimeRange, getSessionDate, isPrivate } from '../../lib/sessions';
import { CatPicture } from '../scenes/CatPicture';
import { Badge } from '../ui/Badge';

/** What the cat does at every step: names the topic, minds the time, brings a friend, checks the list. */
const PICTURES = [
  { doing: 'write', tone: 'bg-sun-200' },
  { doing: 'clock', tone: 'bg-brand-100' },
  { doing: 'friends', tone: 'bg-green-50' },
  { doing: 'checklist', tone: 'bg-sun-200' },
];

const Answer = ({ label, value, placeholder }) => (
  <div>
    <dt className="text-xs text-ink-faint">{label}</dt>
    <dd className={cn('break-words text-sm', value ? 'font-semibold' : 'text-ink-faint')}>{value || placeholder}</dd>
  </div>
);

/** The session as classmates will find it, filled in while the host answers. */
export const SessionPreview = ({ data, step, className }) => {
  const date = getSessionDate(data);
  const time = data.startTime && data.endTime ? formatTimeRange(data.startTime, data.endTime) : null;

  return (
    <section aria-label="Preview" className={className}>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className={cn('flex h-36 items-center justify-center transition-colors duration-300', PICTURES[step].tone)}>
          <CatPicture key={step} doing={PICTURES[step].doing} className="h-28 animate-fade" />
        </div>
        <div className="p-5">
          <p className="text-sm text-ink-soft">How classmates will see it</p>
          <p className={cn('mt-1 line-clamp-2 break-words text-lg font-semibold', !data.title.trim() && 'text-ink-faint')}>
            {data.title.trim() || 'Your title'}
          </p>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
            <Answer label="Date" value={date && formatShortDate(date)} placeholder="Pick a date" />
            {!isPrivate(data) && (
              <>
                <Answer label="Time" value={time} placeholder="Pick a time" />
                <Answer label="Place" value={data.location.trim()} placeholder="Say where" />
                <Answer
                  label="Room for"
                  value={data.maxParticipants && `${data.maxParticipants} people`}
                  placeholder="Any number"
                />
              </>
            )}
          </dl>
          {isPrivate(data) && (
            <p className="mt-3 flex gap-2 rounded-lg bg-brand-50 p-3 text-sm text-ink-soft">
              <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
              The time and place stay hidden until someone enters your password.
            </p>
          )}
          {data.tags.length > 0 && (
            <ul aria-label="Topics" className="mt-4 flex flex-wrap gap-1.5">
              {data.tags.map((tag) => (
                <li key={tag} className="max-w-full">
                  <Badge tone="brand" className="max-w-full whitespace-normal break-all">
                    {tag}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
