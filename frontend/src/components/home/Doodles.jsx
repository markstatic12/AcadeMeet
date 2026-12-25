import { cn } from '../../lib/cn';

/* Pen marks that draw themselves. Decoration only, so all of them are hidden from screen readers. */
const Doodle = ({ viewBox, paths, className, ...props }) => (
  <svg viewBox={viewBox} className={cn('doodle', className)} aria-hidden {...props}>
    {paths.map((d, index) => (
      <path key={d} d={d} pathLength="1" style={{ '--stroke': index }} />
    ))}
  </svg>
);

/** Three quick marks at the corner of a heading. */
export const Burst = ({ className }) => (
  <Doodle viewBox="0 0 34 30" className={cn('home-burst', className)} paths={['M3 27L11 25', 'M8 9L16 17', 'M26 3L25 14']} />
);

/** The same marks with a little hop at the end, for the main heading. */
export const Hop = ({ className }) => (
  <Doodle
    viewBox="0 0 92 44"
    className={className}
    paths={['M4 20L15 30', 'M17 7L25 25', 'M37 3L35 23', 'M42 30C50 14 60 12 64 24C66 30 60 33 60 27C61 17 76 16 88 39']}
  />
);

export const Underline = ({ className }) => (
  <Doodle
    viewBox="0 0 300 26"
    preserveAspectRatio="none"
    className={className}
    paths={['M4 12C70 5 200 3 296 8', 'M296 8C210 9 120 13 58 18', 'M58 18C110 17 170 17 216 21']}
  />
);
