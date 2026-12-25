/* Drawn once across the whole screen; the card and the house move in front of it. */
const C = { star: '#C9D0FF', moon: '#FFE9BD', hill: '#2B3160', near: '#353C74' };

/** [across %, down %, radius in px, twinkles]. */
const STARS = [
  [2, 12, 1.4],
  [4.5, 44, 1.1, true],
  [8, 26, 1.8],
  [11, 3, 1.1],
  [14.5, 52, 1.4],
  [18, 33, 1.1, true],
  [23, 45, 1.6],
  [27, 28, 1.1],
  [31, 6, 1.6, true],
  [34, 38, 1.2],
  [38, 22, 1.7],
  [41, 50, 1.1],
  [46.5, 24, 1.2, true],
  [47, 33, 1.7],
  [50, 48, 1.1],
  [53, 28, 1.3],
  [57, 38, 1.1, true],
  [61, 27, 1.7],
  [66, 4, 1.1],
  [70, 31, 1.2, true],
  [74, 9, 1.6],
  [77, 24, 1.1],
  [81, 36, 1.7],
  [84, 6, 1.2, true],
  [87, 27, 1.1],
  [90, 45, 1.5],
  [86.5, 17, 1.1],
  [95.5, 33, 1.7, true],
  [98, 7, 1.2],
  [98.5, 50, 1.1],
];

/** [x, width, height, near], repeating well past the widest screens. */
const HILLS = [
  [-6, 18, 30],
  [10, 13, 18, true],
  [30, 19, 40],
  [46, 14, 24, true],
  [66, 16, 20],
  [84, 19, 34, true],
  [101, 14, 44],
  [118, 12, 18, true],
  [136, 18, 28],
  [152, 15, 36, true],
  [172, 12, 20],
  [190, 19, 38, true],
  [207, 14, 26],
  [226, 18, 42],
  [242, 13, 22, true],
  [262, 19, 34],
  [279, 14, 20, true],
  [298, 18, 40],
  [314, 14, 26, true],
  [334, 19, 32],
  [352, 13, 20, true],
  [370, 18, 38],
  [387, 14, 24, true],
  [406, 19, 34],
  [424, 13, 20, true],
];

export const Hills = ({ far, near, scale = 1 }) =>
  HILLS.map(([x, width, fullHeight, isNear]) => [x, width, fullHeight * scale, isNear]).map(([x, width, height, isNear]) => (
    <path
      key={x}
      d={`M${x} 80v-${height - width / 2}a${width / 2} ${width / 2} 0 0 1 ${width} 0v${height - width / 2}z`}
      fill={isNear ? near : far}
    />
  ));

export const NightSky = () => (
  <>
    <svg className="absolute inset-0 h-full w-full" aria-hidden>
      {STARS.map(([x, y, r, twinkles]) => (
        <circle key={x} cx={`${x}%`} cy={`${y}%`} r={r} fill={C.star} className={twinkles ? 'star-twinkles' : undefined} />
      ))}
    </svg>
    <svg viewBox="0 -2 440 88" overflow="visible" className="auth-hills" aria-hidden>
      <Hills far={C.hill} near={C.near} />
      <rect x="0" y="79.4" width="2200" height="60" fill={C.near} />
    </svg>
  </>
);

export const Moon = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden>
    <path d="M50.500 5.500A36 36 0 1 0 74.500 50.500A30 30 0 0 1 50.500 5.500Z" fill={C.moon} />
  </svg>
);

/** What a cat sees in the stars. */
export const FishStars = ({ className }) => (
  <svg viewBox="0 0 80 46" className={className} aria-hidden>
    <path
      d="M6 23L22 9L42 13L57 23L73 9L69 23L73 37L57 23L42 34L22 37Z"
      fill="none"
      stroke={C.star}
      strokeWidth=".7"
      opacity=".4"
    />
    {[
      [6, 23],
      [22, 9],
      [42, 13],
      [57, 23],
      [73, 9],
      [69, 23],
      [73, 37],
      [42, 34],
      [22, 37],
      [19, 21],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="1.500" fill={C.star} />
    ))}
  </svg>
);
