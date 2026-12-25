import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { CatPicture } from '../scenes/CatPicture';

const TALLIES = [
  { id: 'thisWeek', cat: 'calendar', label: 'This week', isMain: true },
  { id: 'toJoin', cat: 'wave', label: 'Open to join', to: '/sessions' },
  { id: 'hosting', cat: 'megaphone', label: "You're hosting", to: '/profile', state: { view: 'active' } },
  { id: 'finished', cat: 'graduate', label: 'Finished', to: '/profile', state: { view: 'history' } },
];

/** The student's own numbers, each leading to the sessions it counts. This week's are listed right below. */
export const Tallies = ({ counts }) => (
  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
    {TALLIES.map(({ id, cat, label, to, state, isMain }, index) => {
      const value = counts[id];
      const content = (
        <>
          <span className="flex items-center justify-between gap-2">
            <CatPicture doing={cat} className="h-14 shrink-0" />
            <span className="text-2xl font-bold tabular-nums">{value ?? <span aria-label="Loading">–</span>}</span>
          </span>
          <span className={cn('mt-2.5 block text-sm font-semibold', isMain ? 'text-brand-100' : 'text-ink-soft')}>{label}</span>
        </>
      );
      return (
        <li key={id} className="arrives" style={{ '--order': 1 + index }}>
          {to ? (
            <Link
              to={to}
              state={state}
              className="block h-full rounded-xl border border-line bg-surface p-4 transition-colors hover:border-brand-600 hover:bg-brand-50"
            >
              {content}
            </Link>
          ) : (
            <div className="h-full rounded-xl bg-brand-600 p-4 text-white">{content}</div>
          )}
        </li>
      );
    })}
  </ul>
);
