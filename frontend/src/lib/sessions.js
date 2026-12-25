import { to12Hour } from '../utils/timeUtils';
import { fromISO, monthIndex, todayISO, toISO } from './dates';

export const isPrivate = (session) => session.sessionPrivacy === 'PRIVATE';

/** Local Date for the session's day, or null when the API sent no usable date. */
export const getSessionDate = ({ month, day, year }) => {
  const index = monthIndex(month);
  if (index < 0 || !day || !year) return null;
  return new Date(Number(year), index, Number(day));
};

/** '2:00 PM' or '14:00' -> minutes since midnight. */
const toMinutes = (time) => {
  const match = String(time ?? '').match(/^(\d{1,2}):(\d{2})\s*(am|pm)?/i);
  if (!match) return 0;
  let hours = Number(match[1]);
  if (match[3]) hours = (hours % 12) + (match[3].toLowerCase() === 'pm' ? 12 : 0);
  return hours * 60 + Number(match[2]);
};

/** Happening now first, then soonest. */
export const sortBySoonest = (sessions) =>
  [...sessions].sort((a, b) => {
    const active = (b.status === 'ACTIVE') - (a.status === 'ACTIVE');
    if (active) return active;
    const byDay = (getSessionDate(a)?.getTime() ?? Infinity) - (getSessionDate(b)?.getTime() ?? Infinity);
    return byDay || toMinutes(a.startTime) - toMinutes(b.startTime);
  });

/** '2:00 – 4:00 PM', repeating AM/PM only when it changes. */
export const formatTimeRange = (start, end) => {
  const from = to12Hour(start);
  const to = to12Hour(end);
  if (!from) return 'Time not set';
  if (!to) return from;
  const sameHalf = from.slice(-2).toUpperCase() === to.slice(-2).toUpperCase();
  return `${sameHalf ? from.slice(0, -2).trim() : from} – ${to}`;
};

/** 'Today', 'Tomorrow', 'In 3 days', or null when it is not coming up this week. */
export const formatRelativeDay = (session) => {
  const date = getSessionDate(session);
  if (!date) return null;
  const days = Math.round((date - fromISO(todayISO())) / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days > 1 && days < 7) return `In ${days} days`;
  return null;
};

export const formatSpots = ({ currentParticipants, maxParticipants }) => {
  const count = currentParticipants || 0;
  if (maxParticipants) return `${count} of ${maxParticipants} joined`;
  return `${count} joined`;
};

export const sessionDayISO = (session) => {
  const date = getSessionDate(session);
  return date ? toISO(date) : null;
};

/** What a list may already show of any session, private ones too, so its screen can open with it. */
export const toPreview = ({ title, month, day, year, status, sessionPrivacy }) => ({
  title,
  month,
  day,
  year,
  status,
  sessionPrivacy,
});
