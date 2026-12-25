import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BellIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { formatTimeAgo } from '../../lib/dates';
import { notify } from '../../lib/feedback';
import { notificationService } from '../../services/notificationService';
import logger from '../../utils/logger';
import { Button, IconButton } from '../ui/Button';
import { Popover } from '../ui/Popover';
import { EmptyState, ErrorState } from '../ui/States';
import { Tabs } from '../ui/Tabs';

const NotificationItem = ({ notification, onOpen, onToggleRead }) => {
  const { read, message, createdAt } = notification;
  const toggleLabel = read ? 'Mark as unread' : 'Mark as read';

  return (
    <li className="flex items-start gap-1 pr-2 transition-colors hover:bg-canvas">
      <button type="button" onClick={onOpen} className="min-w-0 flex-1 py-3 pl-4 text-left focus-visible:-outline-offset-2">
        <span className={cn('block break-words text-sm', read ? 'text-ink-soft' : 'font-semibold')}>
          {!read && <span className="sr-only">Unread: </span>}
          {message}
        </span>
        <span className="mt-0.5 block text-xs text-ink-faint">{formatTimeAgo(createdAt)}</span>
      </button>
      <button
        type="button"
        onClick={onToggleRead}
        aria-label={toggleLabel}
        title={toggleLabel}
        className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-brand-50"
      >
        <span className={cn('h-2.5 w-2.5 rounded-full border-2', read ? 'border-control' : 'border-brand-600 bg-brand-600')} />
      </button>
    </li>
  );
};

export const NotificationsMenu = () => {
  const navigate = useNavigate();
  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const loadCount = async () => {
      try {
        const data = await notificationService.getUnreadCount();
        setUnreadCount(data.count);
      } catch (error) {
        logger.debug('Could not load unread count:', error.message);
      }
    };
    loadCount();
    const interval = setInterval(loadCount, 60000);
    return () => clearInterval(interval);
  }, []);

  // The bell rings when something new is waiting.
  const lastCount = useRef(0);
  useEffect(() => {
    const isNew = unreadCount > lastCount.current;
    lastCount.current = unreadCount;
    if (!isNew || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    anchorRef.current.querySelector('svg').animate(
      [0, 16, -13, 9, -6, 0].map((turn) => ({ transform: `rotate(${turn}deg)`, transformOrigin: '50% 10%' })),
      800,
    );
  }, [unreadCount]);

  const loadNotifications = useCallback(async () => {
    setStatus('loading');
    try {
      const data =
        filter === 'unread'
          ? await notificationService.getUnreadNotifications()
          : await notificationService.getAllNotifications();
      setNotifications(data);
      setStatus('ready');
    } catch (error) {
      logger.debug('Could not load notifications:', error.message);
      setStatus('error');
    }
  }, [filter]);

  useEffect(() => {
    if (open) loadNotifications();
  }, [open, loadNotifications]);

  const setRead = async (notification, read) => {
    if (notification.read === read) return;
    try {
      await (read ? notificationService.markAsRead(notification.id) : notificationService.markAsUnread(notification.id));
      setNotifications((list) => list.map((n) => (n.id === notification.id ? { ...n, read } : n)));
      setUnreadCount((count) => Math.max(0, count + (read ? -1 : 1)));
    } catch {
      notify.error("We couldn't update that notification. Please try again.");
    }
  };

  const handleOpen = async (notification) => {
    setOpen(false);
    if (notification.sessionId) navigate(`/session/${notification.sessionId}`);
    await setRead(notification, true);
  };

  const handleMarkAll = async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications((list) => list.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch {
      notify.error("We couldn't mark them as read. Please try again.");
    }
  };

  return (
    <>
      <IconButton
        ref={anchorRef}
        icon={BellIcon}
        label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {unreadCount > 0 && (
          <span
            aria-hidden
            className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-surface bg-brand-600 px-1 text-xs font-semibold leading-none text-white"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </IconButton>

      <Popover
        open={open}
        onClose={() => setOpen(false)}
        anchorRef={anchorRef}
        align="end"
        role="dialog"
        aria-label="Notifications"
        className="w-96"
      >
        <div className="flex h-14 items-center justify-between pl-4 pr-2">
          <h2 className="font-semibold">Notifications</h2>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={handleMarkAll}>
              Mark all as read
            </Button>
          )}
        </div>
        <Tabs
          label="Filter notifications"
          className="px-3 pb-2"
          value={filter}
          onChange={setFilter}
          tabs={[
            { id: 'all', label: 'All' },
            { id: 'unread', label: 'Unread', count: unreadCount },
          ]}
        />
        {status === 'loading' && notifications.length === 0 && (
          <p role="status" className="px-4 py-12 text-center text-sm text-ink-soft">
            Loading notifications
          </p>
        )}
        {status === 'error' && <ErrorState title="Notifications didn't load" onRetry={loadNotifications} />}
        {status === 'ready' && notifications.length === 0 && (
          <EmptyState
            cat="nap"
            title={filter === 'unread' ? "You're all caught up" : 'No notifications yet'}
            description="We'll let you know when something changes in your sessions."
          />
        )}
        {status !== 'error' && notifications.length > 0 && (
          <ul className="divide-y divide-line">
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onOpen={() => handleOpen(notification)}
                onToggleRead={() => setRead(notification, !notification.read)}
              />
            ))}
          </ul>
        )}
      </Popover>
    </>
  );
};
