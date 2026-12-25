import { useEffect, useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { MONTHS, addDays, addMonths, formatLongDate, fromISO, toISO, todayISO } from '../../lib/dates';
import { IconButton } from './Button';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** Yellow is today, indigo the chosen day, and pale indigo a day with sessions. */
const getDayTone = ({ isSelected, isToday, hasSessions }) => {
  if (isSelected) return 'bg-brand-600 font-semibold text-white';
  if (isToday) return 'bg-sun-400 font-semibold text-ink hover:bg-sun-200';
  if (hasSessions) return 'bg-brand-100 font-semibold text-brand-700 hover:bg-brand-200';
  return 'hover:bg-brand-100';
};

/**
 * One month as a grid, starting on Monday. Used by the dashboard and DatePicker.
 * `selected` and `onSelect` use 'YYYY-MM-DD'. `countFor(iso)` marks days with sessions.
 */
export const MonthCalendar = ({ month, onMonthChange, selected, onSelect, countFor, min, autoFocus = false }) => {
  const gridRef = useRef(null);
  const moveFocus = useRef(autoFocus);
  const today = todayISO();
  const monthKey = toISO(month).slice(0, 7);
  const [cursor, setCursor] = useState(selected || today);
  // Exactly one day is reachable by Tab; arrows move between the rest.
  const focusable = cursor.startsWith(monthKey) ? cursor : `${monthKey}-01`;

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector(`[data-day="${focusable}"]`)?.focus({ preventScroll: true });
  }, [focusable]);

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const leading = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7;

  const handleKeyDown = (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = addDays(focusable, step);
    moveFocus.current = true;
    setCursor(next);
    if (!next.startsWith(monthKey)) onMonthChange(addMonths(fromISO(next), 0));
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="pl-2 text-base font-semibold" aria-live="polite">
          {MONTHS[month.getMonth()]} {month.getFullYear()}
        </p>
        <div className="flex">
          <IconButton icon={ChevronLeftIcon} label="Previous month" onClick={() => onMonthChange(addMonths(month, -1))} />
          <IconButton icon={ChevronRightIcon} label="Next month" onClick={() => onMonthChange(addMonths(month, 1))} />
        </div>
      </div>

      <div className="grid grid-cols-7 pb-1 text-center text-xs text-ink-faint" aria-hidden>
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div ref={gridRef} className="grid grid-cols-7 gap-y-0.5" onKeyDown={handleKeyDown}>
        {Array.from({ length: daysInMonth }, (_, index) => {
          const iso = `${monthKey}-${String(index + 1).padStart(2, '0')}`;
          const isSelected = iso === selected;
          const isToday = iso === today;
          const count = countFor?.(iso) ?? 0;
          return (
            <button
              key={iso}
              type="button"
              data-day={iso}
              tabIndex={iso === focusable ? 0 : -1}
              disabled={Boolean(min) && iso < min}
              aria-pressed={isSelected}
              aria-current={isToday ? 'date' : undefined}
              aria-label={`${formatLongDate(fromISO(iso))}${count ? `, ${count} ${count === 1 ? 'session' : 'sessions'}` : ''}`}
              onClick={() => {
                setCursor(iso);
                onSelect(iso);
              }}
              style={index === 0 ? { gridColumnStart: leading + 1 } : undefined}
              className={cn(
                'relative mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm tabular-nums transition-colors',
                'disabled:cursor-not-allowed disabled:text-control disabled:hover:bg-transparent',
                getDayTone({ isSelected, isToday, hasSessions: count > 0 }),
              )}
            >
              {index + 1}
              {count > 0 && (
                <span
                  className={cn('absolute bottom-1 h-1.5 w-1.5 rounded-full', isSelected ? 'bg-sun-400' : 'bg-brand-600')}
                  aria-hidden
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
