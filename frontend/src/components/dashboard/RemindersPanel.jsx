import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { useReminders } from '../../services/DashboardLogic';
import logger from '../../utils/logger';
import { ErrorState } from '../ui/States';

const formatScheduled = (timestamp) => {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
};

export const RemindersPanel = () => {
  const navigate = useNavigate();
  const { reminders, status, reload, markRead } = useReminders();

  const handleOpen = (reminder) => {
    markRead(reminder.id).catch((error) => logger.debug('Could not mark reminder as read:', error.message));
    navigate(`/session/${reminder.sessionId}`);
  };

  return (
    <section>
      <h2 className="mb-2 px-1 font-semibold">Reminders</h2>
      <div className="overflow-hidden rounded-lg bg-surface">
        {status === 'error' && reminders.length === 0 && <ErrorState title="Reminders didn't load" onRetry={reload} />}
        {status !== 'error' && reminders.length === 0 && (
          <p className="p-4 text-sm text-ink-soft">
            {status === 'loading' ? 'Loading reminders' : "Join a session and we'll remind you before it starts."}
          </p>
        )}
        {reminders.length > 0 && (
          <ul className="divide-y divide-line">
            {reminders.map((reminder) => (
              <li key={reminder.id}>
                <button
                  type="button"
                  onClick={() => handleOpen(reminder)}
                  className="block w-full px-4 py-3 text-left transition-colors hover:bg-brand-50 focus-visible:-outline-offset-2"
                >
                  <span className={cn('block break-words text-sm', reminder.read ? 'text-ink-soft' : 'font-semibold')}>
                    {reminder.message}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-faint">{formatScheduled(reminder.scheduledTime)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
