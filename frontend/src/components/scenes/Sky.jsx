import { cn } from '../../lib/cn';
import { Moon } from '../auth/NightSky';

/** A plain sky with a moon or a sun, in the colours from useSky. Needs a `sky-banner` around it. */
export const Sky = ({ sky, className = 'rounded-2xl' }) => (
  <div className={cn('absolute inset-0 overflow-hidden', className)} style={{ background: sky.sky }} aria-hidden>
    {sky.isDark ? (
      <Moon className="absolute right-5 top-4 h-8 w-8" />
    ) : (
      <svg viewBox="0 0 40 40" className="absolute right-4 top-3 h-10 w-10">
        <circle cx="20" cy="20" r="18" fill={sky.sun} />
      </svg>
    )}
    <div className="sky-ground" style={{ background: sky.ground }} />
  </div>
);
