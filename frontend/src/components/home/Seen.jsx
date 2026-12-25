import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';

/**
 * Part of the home page whose contents make their entrance once, when it scrolls into view.
 * Mark what should move with `enter` and a direction from home.css, and `--order` for its turn.
 * `margin` is how far inside the bottom of the window it has to be first.
 */
export const Seen = ({ as: Tag = 'div', className, margin = '-18%', onSeen, children, ...props }) => {
  const ref = useRef(null);
  const [isSeen, setIsSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsSeen(true);
        observer.disconnect();
      },
      { rootMargin: `0px 0px ${margin} 0px` },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [margin]);

  useEffect(() => {
    if (isSeen) onSeen?.();
  }, [isSeen, onSeen]);

  return (
    <Tag ref={ref} className={cn('seen', className, isSeen && 'is-seen')} {...props}>
      {children}
    </Tag>
  );
};
