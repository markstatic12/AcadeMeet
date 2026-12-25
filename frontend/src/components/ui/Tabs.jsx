import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';

/** Pill tabs, with a filled pill that slides to the chosen one. `tabs` are `{ id, label, count }`. */
export const Tabs = ({ tabs, value, onChange, label, className }) => {
  const listRef = useRef(null);
  const [pill, setPill] = useState(null);

  // Labels change width when their counts load or the font arrives.
  useLayoutEffect(() => {
    const list = listRef.current;
    const measure = () => {
      const tab = list.querySelector('[aria-selected="true"]');
      if (tab) setPill({ transform: `translateX(${tab.offsetLeft}px)`, width: tab.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    list.querySelectorAll('[role="tab"]').forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  }, [value, tabs.length]);

  const handleKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = tabs.findIndex((tab) => tab.id === value);
    const next = (index + step + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    listRef.current.querySelectorAll('[role="tab"]')[next].focus();
  };

  return (
    <div className={cn('no-scrollbar overflow-x-auto', className)}>
      <div ref={listRef} role="tablist" aria-label={label} onKeyDown={handleKeyDown} className="relative flex w-max gap-1">
        {pill && (
          <span
            aria-hidden
            style={pill}
            className="absolute inset-y-0 left-0 rounded-full bg-brand-600 transition-[transform,width] duration-300 ease-out"
          />
        )}
        {tabs.map((tab) => {
          const active = tab.id === value;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(tab.id)}
              className={cn(
                'relative flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-200 focus-visible:-outline-offset-4',
                active ? 'text-white focus-visible:outline-white' : 'text-ink-soft hover:bg-brand-100 hover:text-brand-700',
              )}
            >
              {tab.label}
              {tab.count > 0 && (
                <span
                  className={cn(
                    'flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs tabular-nums',
                    active ? 'bg-sun-400 text-ink' : 'bg-brand-100 text-brand-700',
                  )}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
