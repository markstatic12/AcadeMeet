import { useRef, useState } from 'react';
import { CalendarIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { formatShortDate, fromISO } from '../../lib/dates';
import { Button } from './Button';
import { MonthCalendar } from './MonthCalendar';
import { Popover } from './Popover';

/** Date field with a calendar dropdown. `value` and `onChange` use 'YYYY-MM-DD' or ''. */
export const DatePicker = ({
  value,
  onChange,
  placeholder = 'Pick a date',
  min,
  clearable = false,
  size = 'md',
  className,
  ...props
}) => {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => new Date());
  const triggerRef = useRef(null);
  const date = fromISO(value);

  const finish = (next) => {
    onChange(next);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setMonth(date ?? new Date());
          setOpen((o) => !o);
        }}
        className={cn(
          'control flex items-center justify-between gap-2 text-left',
          size === 'sm' ? 'h-10 text-sm' : 'h-11',
          className,
        )}
        {...props}
      >
        <span className={cn('truncate', !date && 'text-ink-faint')}>{date ? formatShortDate(date) : placeholder}</span>
        <CalendarIcon className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
      </button>

      <Popover
        open={open}
        onClose={() => setOpen(false)}
        anchorRef={triggerRef}
        role="dialog"
        aria-label="Choose a date"
        className="w-80 p-3"
      >
        <MonthCalendar month={month} onMonthChange={setMonth} selected={value} onSelect={finish} min={min} autoFocus />
        {clearable && value && (
          <div className="mt-2 border-t border-line pt-2">
            <Button variant="ghost" size="sm" className="w-full" onClick={() => finish('')}>
              Clear date
            </Button>
          </div>
        )}
      </Popover>
    </>
  );
};
