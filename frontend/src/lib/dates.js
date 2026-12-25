export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const pad = (n) => String(n).padStart(2, '0');

/** Date -> 'YYYY-MM-DD' in local time. */
export const toISO = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** 'YYYY-MM-DD' -> local Date, or null. */
export const fromISO = (iso) => {
  if (!iso) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const todayISO = () => toISO(new Date());

export const addDays = (iso, days) => {
  const date = fromISO(iso);
  date.setDate(date.getDate() + days);
  return toISO(date);
};

export const addMonths = (date, months) => new Date(date.getFullYear(), date.getMonth() + months, 1);

/** The API sends month names, in either case. Returns 0-11, or -1. */
export const monthIndex = (name) => MONTHS.findIndex((m) => m.toLowerCase() === String(name ?? '').toLowerCase());

export const formatLongDate = (date) =>
  date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

export const formatShortDate = (date) =>
  date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

export const formatTimeAgo = (timestamp) => {
  const date = new Date(timestamp);
  const minutes = Math.floor((Date.now() - date) / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} hr ago`;
  if (minutes < 2880) return 'Yesterday';
  if (minutes < 10080) return `${Math.floor(minutes / 1440)} days ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
