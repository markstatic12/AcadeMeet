import { cloneElement, useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import './hoverFill.css';
import { Popover } from './Popover';

const MenuList = ({ items, header, onClose, anchorRef }) => {
  const listRef = useRef(null);

  useEffect(() => {
    listRef.current?.querySelector('[role="menuitem"]')?.focus();
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === 'Tab') {
      onClose();
      return;
    }
    const buttons = [...listRef.current.querySelectorAll('[role="menuitem"]')];
    const current = buttons.indexOf(document.activeElement);
    const target = {
      ArrowDown: buttons[(current + 1) % buttons.length],
      ArrowUp: buttons[(current - 1 + buttons.length) % buttons.length],
      Home: buttons[0],
      End: buttons[buttons.length - 1],
    }[event.key];
    if (target) {
      event.preventDefault();
      target.focus();
    }
  };

  return (
    <div ref={listRef} role="menu" onKeyDown={handleKeyDown}>
      {header && <div className="border-b border-line px-4 py-3">{header}</div>}
      <div className="p-1.5">
        {items.map(({ label, icon: Icon, onSelect, tone, fills }) => (
          <button
            key={label}
            type="button"
            role="menuitem"
            tabIndex={-1}
            onClick={() => {
              onClose();
              anchorRef.current?.focus();
              onSelect();
            }}
            className={cn(
              'flex h-11 w-full items-center gap-3 rounded-full px-4 text-left text-sm transition-colors sm:h-10',
              tone === 'danger' ? 'text-red-600 hover:bg-red-50' : 'text-ink hover:bg-brand-50',
              fills && 'hover-fill',
            )}
          >
            {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden />}
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

/** Dropdown of actions. `trigger` is a button element; `items` are `{ label, icon, onSelect, tone, fills }`. */
export const Menu = ({ trigger, items, header, align = 'end', className }) => {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef(null);
  const close = () => setOpen(false);

  return (
    <>
      {cloneElement(trigger, {
        ref: anchorRef,
        'aria-haspopup': 'menu',
        'aria-expanded': open,
        onClick: () => setOpen((o) => !o),
      })}
      <Popover open={open} onClose={close} anchorRef={anchorRef} align={align} className={cn('min-w-48', className)}>
        <MenuList items={items} header={header} onClose={close} anchorRef={anchorRef} />
      </Popover>
    </>
  );
};
