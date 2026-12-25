import { useEffect, useId, useRef, useState } from 'react';
import { CheckIcon, ChevronDownIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { Popover } from './Popover';

/**
 * Dropdown for choosing one value. Replaces the native <select>.
 * `options` are `{ value, label }`; `onChange` receives the value.
 * Keyboard: arrows, Home, End, Enter, Escape, and typing to jump.
 */
export const Select = ({
  value,
  onChange,
  options,
  placeholder = 'Choose one',
  size = 'md',
  scrollTo,
  disabled = false,
  className,
  ...props
}) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const typed = useRef({ text: '', at: 0 });
  const wasOpen = useRef(false);
  const listId = useId();

  const selectedIndex = options.findIndex((o) => String(o.value) === String(value ?? ''));
  const selected = options[selectedIndex];

  const openList = () => {
    const start = selectedIndex >= 0 ? selectedIndex : options.findIndex((o) => o.value === scrollTo);
    setActive(Math.max(0, start));
    setOpen(true);
  };

  const choose = (index) => {
    if (options[index]) onChange(options[index].value);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) {
      wasOpen.current = false;
      return;
    }
    listRef.current?.children[active]?.scrollIntoView({ block: wasOpen.current ? 'nearest' : 'center' });
    wasOpen.current = true;
  }, [open, active]);

  const jumpTo = (key) => {
    const now = Date.now();
    const text = (now - typed.current.at > 700 ? '' : typed.current.text) + key.toLowerCase();
    typed.current = { text, at: now };
    const match = options.findIndex((o) => o.label.toLowerCase().startsWith(text));
    if (match < 0) return;
    if (open) setActive(match);
    else onChange(options[match].value);
  };

  const handleKeyDown = (event) => {
    const { key } = event;
    const last = options.length - 1;

    if (key.length === 1 && key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      jumpTo(key);
      return;
    }
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        event.preventDefault();
        openList();
      }
      return;
    }

    if (key === 'Tab') {
      choose(active);
      return;
    }
    const actions = {
      ArrowDown: () => setActive((i) => Math.min(last, i + 1)),
      ArrowUp: () => setActive((i) => Math.max(0, i - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => choose(active),
      ' ': () => choose(active),
      Escape: () => setOpen(false),
    };
    if (actions[key]) {
      event.preventDefault();
      event.stopPropagation();
      actions[key]();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        className={cn(
          'control flex items-center justify-between gap-2 text-left',
          size === 'sm' ? 'h-10 text-sm' : 'h-11',
          className,
        )}
        {...props}
      >
        <span className={cn('truncate', !selected && 'text-ink-faint')}>{selected?.label ?? placeholder}</span>
        <ChevronDownIcon className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
      </button>

      <Popover open={open} onClose={() => setOpen(false)} anchorRef={triggerRef} matchWidth>
        <ul ref={listRef} id={listId} role="listbox" className="max-h-72 overflow-y-auto p-1.5">
          {options.map((option, index) => {
            const isSelected = index === selectedIndex;
            return (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActive(index)}
                // Keep focus on the trigger so the keyboard keeps working.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(index)}
                className={cn(
                  'flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-full px-4 py-2 text-sm sm:min-h-10',
                  index === active && 'bg-brand-50',
                  isSelected && 'font-semibold text-brand-700',
                )}
              >
                <span className="min-w-0">{option.label}</span>
                {isSelected && <CheckIcon className="h-4 w-4 shrink-0" aria-hidden />}
              </li>
            );
          })}
        </ul>
      </Popover>
    </>
  );
};
