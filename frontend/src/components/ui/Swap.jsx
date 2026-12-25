import { useLayoutEffect, useRef } from 'react';

const DIRECTIONS = { up: 'translateY(12px)', next: 'translateX(48px)', back: 'translateX(-48px)' };

/**
 * Brings its contents in whenever `id` changes, but not the first time: a screen that is
 * already there should not move. `from` is where they come from.
 */
export const Swap = ({ id, from = 'up', className, children }) => {
  const ref = useRef(null);
  const shown = useRef(id);

  useLayoutEffect(() => {
    if (shown.current === id) return;
    shown.current = id;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ref.current.animate(
      [
        { opacity: 0, transform: DIRECTIONS[from] },
        { opacity: 1, transform: 'none' },
      ],
      {
        duration: 300,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
    );
  }, [id, from]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
