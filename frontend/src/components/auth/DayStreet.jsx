import { SneakingCat } from './Cat';
import { Hills } from './NightSky';

const C = { far: '#E4E8FF', near: '#D6DCFF', ground: '#C5CCFF', trunk: '#A9B3FF', sun: '#FFD98A' };

/** [x, height] */
const TREES = [
  [5, 11],
  [27, 13],
  [64, 9],
  [97, 12],
  [132, 11],
  [168, 13],
  [206, 10],
  [222, 13],
  [258, 11],
  [294, 12],
  [330, 10],
];

/** The same street by day, seen through the card behind the form. */
export const DayStreet = ({ intro }) => (
  <>
    <svg viewBox="0 -2 440 88" className="auth-hills" aria-hidden>
      {/* Lower than at night, to stay clear of the form's text. */}
      <Hills far={C.far} near={C.near} scale={0.6} />
    </svg>
    {intro && (
      <svg viewBox="-24 -2 139.2 88" className="auth-day-cat cat-intro" aria-hidden>
        <SneakingCat className="cat-sneaks" />
      </svg>
    )}
    <svg viewBox="0 -2 440 88" className="auth-hills" aria-hidden>
      {TREES.map(([x, height]) => (
        <g key={x}>
          <rect x={x - 0.5} y={80 - height} width="1" height={height} fill={C.trunk} />
          <rect x={x - 3.2} y={80 - height} width="6.4" height={height - 3} rx="3.2" fill={C.ground} />
        </g>
      ))}
      <rect x="-1000" y="79.4" width="2200" height="60" fill={C.ground} />
    </svg>
  </>
);

export const Sun = ({ className }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden>
    <circle cx="20" cy="20" r="18" fill={C.sun} />
  </svg>
);
