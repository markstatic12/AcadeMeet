import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLoad } from '../hooks/useLoad';
import { getSessionDate, sessionDayISO, sortBySoonest } from '../lib/sessions';
import { MONTHS, addDays, fromISO, todayISO } from '../lib/dates';
import { openCache } from '../lib/screenCache';
import { notificationService } from './notificationService';
import { asList, loadAllSessions, loadFinishedSessions } from './sessionLoaders';
import { sessionService } from './SessionService';

/** Sessions the student joined or hosts, soonest first. */
const loadUpcoming = async () => {
  const write = openCache();
  const [joined, hosted] = await Promise.all([sessionService.getJoinedSessions(), sessionService.getUserHostedSessions()]);
  // Your profile lists these too, so it can open with them.
  write('hosting', sortBySoonest(asList(hosted)));
  const byId = new Map(asList(joined).map((session) => [session.id, session]));
  asList(hosted)
    .filter(({ status }) => status === 'ACTIVE' || status === 'SCHEDULED')
    .forEach((session) => byId.set(session.id, { ...session, isHosting: true }));
  return sortBySoonest([...byId.values()]);
};

const loadPopular = async () => asList(await sessionService.getTrendingSessions()).filter((s) => s.status !== 'COMPLETED');

const isOpen = ({ status }) => status === 'ACTIVE' || status === 'SCHEDULED';

/** The four numbers under the banner. Each is null until its sessions have loaded. */
const countUp = ({ upcoming, all, finished, userId }) => {
  const nextWeek = fromISO(addDays(todayISO(), 7));
  const mine = new Set(upcoming.data.map(({ id }) => id));
  const when = (list, count) => (list.status === 'ready' ? count() : null);
  return {
    thisWeek: when(upcoming, () => upcoming.data.filter((s) => (getSessionDate(s) ?? nextWeek) < nextWeek).length),
    hosting: when(upcoming, () => upcoming.data.filter(({ isHosting }) => isHosting).length),
    finished: when(finished, () => finished.data.length),
    toJoin: when(
      all,
      () =>
        all.data.filter(
          (s) =>
            isOpen(s) &&
            !mine.has(s.id) &&
            s.createdBy?.id !== userId &&
            !(s.maxParticipants && (s.currentParticipants || 0) >= s.maxParticipants),
        ).length,
    ),
  };
};

export const useDashboardPage = (userId) => {
  const upcoming = useLoad(loadUpcoming, [], 'upcoming');
  const popular = useLoad(loadPopular, [], 'popular');
  const all = useLoad(loadAllSessions, [], 'sessions');
  const finished = useLoad(loadFinishedSessions, [], 'finished');
  return { upcoming, popular, counts: countUp({ upcoming, all, finished, userId }), allSessions: all.data };
};

/** Calendar state: the visible month, the chosen day and that day's sessions. */
export const useSessionCalendar = (sessions) => {
  const [month, setMonth] = useState(() => new Date());
  const [day, setDay] = useState(todayISO);

  const counts = useMemo(() => {
    const result = {};
    sessions.forEach((session) => {
      const iso = sessionDayISO(session);
      if (iso) result[iso] = (result[iso] ?? 0) + 1;
    });
    return result;
  }, [sessions]);

  const loadDay = useCallback(async () => {
    const date = fromISO(day);
    const result = await sessionService.getSessionsByDate(date.getFullYear(), MONTHS[date.getMonth()], date.getDate());
    return sortBySoonest(asList(result).filter(({ status }) => status !== 'TRASH' && status !== 'DELETED'));
  }, [day]);

  return {
    month,
    setMonth,
    day,
    setDay,
    countFor: (iso) => counts[iso] ?? 0,
    agenda: useLoad(loadDay, [], `day:${day}`),
  };
};

/** Active reminders, refreshed every minute. */
export const useReminders = () => {
  const { data, status, reload } = useLoad(notificationService.getActiveReminders, [], 'reminders');
  const [readIds, setReadIds] = useState([]);

  useEffect(() => {
    const interval = setInterval(reload, 60000);
    return () => clearInterval(interval);
  }, [reload]);

  const markRead = async (id) => {
    await notificationService.markAsRead(id);
    setReadIds((ids) => [...ids, id]);
  };

  const reminders = asList(data).map((r) => (readIds.includes(r.id) ? { ...r, read: true } : r));
  return { reminders, status, reload, markRead };
};
