import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { IconButton } from './Button';

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const DialogPanel = ({ onClose, title, description, footer, size, role, children }) => {
  const panelRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const previous = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const panel = panelRef.current;
    if (!panel.contains(document.activeElement)) {
      (panel.querySelector('[data-autofocus]') ?? panel).focus();
    }
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
      return;
    }
    // Dropdowns opened from here render outside the panel and manage their own keys.
    if (event.key !== 'Tab' || !panelRef.current.contains(event.target)) return;
    const items = [...panelRef.current.querySelectorAll(FOCUSABLE)];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && (event.target === first || event.target === panelRef.current)) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && event.target === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-40 flex animate-fade items-end justify-center bg-ink/40 sm:items-center sm:p-6"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={panelRef}
        role={role}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn(
          'flex max-h-[90dvh] w-full flex-col rounded-t-xl bg-surface shadow-pop outline-none sm:rounded-xl',
          size === 'sm' ? 'sm:max-w-md' : 'sm:max-w-lg',
        )}
      >
        <div className="flex items-start justify-between gap-4 px-5 pt-5">
          <div className="min-w-0">
            <h2 id={titleId} className="text-lg font-semibold">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="mt-1 text-sm text-ink-soft">
                {description}
              </p>
            )}
          </div>
          <IconButton icon={CloseIcon} label="Close" onClick={onClose} className="-mr-2 -mt-2" />
        </div>
        {children ? <div className="min-h-0 overflow-y-auto px-5 py-5">{children}</div> : <div className="h-5" />}
        {footer && (
          <div className="flex flex-col-reverse gap-2 border-t border-line px-5 py-4 sm:flex-row sm:justify-end">{footer}</div>
        )}
      </div>
    </div>,
    document.body,
  );
};

/** Modal. Traps focus, closes on Escape or outside press, and returns focus when done. */
export const Dialog = ({ open, size = 'md', role = 'dialog', ...props }) =>
  open ? <DialogPanel size={size} role={role} {...props} /> : null;
