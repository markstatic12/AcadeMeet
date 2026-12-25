import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/cn';

const GAP = 6;
const EDGE = 8;

/**
 * Floating panel attached to `anchorRef`. Stays on screen, flips above when there
 * is no room below, and closes on outside press or Escape.
 */
export const Popover = ({ open, onClose, anchorRef, align = 'start', matchWidth = false, className, children, ...props }) => {
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const [style, setStyle] = useState(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  const place = useCallback(() => {
    const anchor = anchorRef.current?.getBoundingClientRect();
    const panel = panelRef.current;
    if (!anchor || !panel) return;

    const below = window.innerHeight - anchor.bottom - GAP - EDGE;
    const above = anchor.top - GAP - EDGE;
    const flip = panel.scrollHeight > below && above > below;
    const width = matchWidth ? anchor.width : panel.offsetWidth;
    const left = align === 'end' ? anchor.right - width : anchor.left;

    setStyle({
      left: Math.max(EDGE, Math.min(left, window.innerWidth - width - EDGE)),
      width: matchWidth ? width : undefined,
      maxHeight: Math.max(160, flip ? above : below),
      ...(flip ? { bottom: window.innerHeight - anchor.top + GAP } : { top: anchor.bottom + GAP }),
    });
  }, [anchorRef, align, matchWidth]);

  useLayoutEffect(() => {
    if (open) place();
  }, [open, place, children]);

  useEffect(() => {
    if (!open) return undefined;
    const onPress = (event) => {
      if (panelRef.current?.contains(event.target) || anchorRef.current?.contains(event.target)) return;
      onCloseRef.current();
    };
    document.addEventListener('mousedown', onPress);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      document.removeEventListener('mousedown', onPress);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, place, anchorRef]);

  if (!open) return null;

  const handleKeyDown = (event) => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    onClose();
    anchorRef.current?.focus();
  };

  return createPortal(
    <div
      ref={panelRef}
      // Transparent, not hidden, until placed: hidden elements cannot take focus.
      style={{ position: 'fixed', opacity: style ? undefined : 0, ...style }}
      className={cn(
        'z-50 max-w-[calc(100vw-1rem)] animate-fade overflow-y-auto rounded-xl border border-line bg-surface shadow-pop',
        className,
      )}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </div>,
    document.body,
  );
};
