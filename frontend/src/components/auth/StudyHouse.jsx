import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { Butterfly, CatBook, CatHead, CatPaw, CatTail, SneakingCat } from './Cat';
import { Attic, Coffee, Entrance, Library, Pair, PlantRoom, Whiteboard } from './Rooms';
import './catIntro.css';
import './catLife.css';
import { bringCatToLife } from './catLife';

// The illustration has its own small palette. Interface colours stay in tailwind.config.js.
const C = { night: '#12152E', ground: '#353C74', wall: '#FFE0A0', wallWarm: '#FFD07A', brand: '#4B57D9' };
/** In the order the lights come on. */
const ROOMS = [
  { Scene: Entrance, x: 13, y: 55.8, height: 23.8, wall: '#FFE9BD' },
  { Scene: Whiteboard, x: 39.1, y: 53.8, height: 25.8, wall: C.wallWarm },
  { Scene: Pair, x: 13, y: 34.2, height: 20.6, wall: C.wallWarm },
  { Scene: Coffee, x: 65.1, y: 53.8, height: 25.8, wall: C.wall },
  { Scene: Library, x: 39.1, y: 27.2, height: 25.6, wall: C.wall },
  { Scene: PlantRoom, x: 65.1, y: 27.2, height: 25.6, wall: C.wallWarm },
  { Scene: Attic, x: 13, y: 12.6, height: 20.6, wall: C.wall },
];

/** Where the cat ends up: sitting in the dip of the roof. */
const CAT = { x: 40.1, y: -14 };

const TALL_ARCH = 'M0 79.5V19.54a19.54 19.54 0 0 1 39.08 0V79.5H26.04V19.3a6.5 6.5 0 0 0-13 0V79.5z';
const DOUBLE_ARCH =
  'M71.63 14.67a19.54 19.17 0 0 1 19.54 19.17V79.5h-13V33.84a6.54 6.38 0 0 0-13.04 0V79.5H52.09V33.84a6.5 6.38 0 0 0-13 0V79.5H26.05V33.84A19.54 19.17 0 0 1 58.63 19.62a19.5 19.17 0 0 1 13-4.95z';

/**
 * A house full of students, with the AcadeMeet cat reading on the roof.
 * `lit` is how many rooms have their lights on, from none (0) to all of them (7).
 * With `intro` the cat makes its entrance first; see catIntro.css.
 * While `alive` it reads, plays and looks around; see catLife.js.
 * By day, pass the colour of the ground and of the blinds in rooms nobody is using.
 */
export const StudyHouse = ({
  lit = ROOMS.length,
  intro = false,
  alive = false,
  ground = C.ground,
  blinds = C.night,
  className,
}) => {
  // Rooms lit later, by answering questions, should not wait for the entrance.
  const [litAtStart] = useState(lit);
  const svgRef = useRef(null);

  useEffect(() => (alive ? bringCatToLife(svgRef.current) : undefined), [alive]);

  return (
    <svg
      ref={svgRef}
      viewBox="-24 -2 139.2 88"
      preserveAspectRatio="xMidYMax meet"
      overflow="visible"
      className={cn(intro && 'cat-intro', className)}
      aria-hidden
    >
      {intro && <SneakingCat className="cat-sneaks" />}
      <g className="cat-tail">
        <g className="cat-tail-sway">
          <CatTail />
        </g>
      </g>
      <g className="cat-rises">
        <CatPaw />
        <g className="cat-head-pose">
          <g className="cat-breath">
            <CatHead x={CAT.x} y={CAT.y} />
          </g>
        </g>
        {intro && (
          <g className="cat-book-behind">
            <CatBook x={CAT.x} y={CAT.y} />
          </g>
        )}
      </g>
      <rect className="house-ground" x="-1000" y="79.4" width="2200" height="60" fill={ground} />

      {ROOMS.map(({ Scene, x, y, height, wall }, index) => (
        <svg key={`${x}-${y}`} x={x} y={y} width="13.1" height={height} viewBox={`0 0 131 ${height * 10}`}>
          <rect width="131" height={height * 10} fill={wall} />
          <Scene />
          <rect
            width="131"
            height={height * 10}
            fill={blinds}
            style={{ '--room': index }}
            className={cn(
              'transition-opacity duration-300',
              index < lit ? 'opacity-0' : 'opacity-95',
              index < litAtStart && 'room-lights-up',
            )}
          />
        </svg>
      ))}

      <path d="M39 52.6h13.3v1.4H39zM65 52.6h13.3v1.4H65z" fill={C.brand} />
      <path d="M13 33h13.1v1.4H13zM13 54.6h13.1V56H13z" fill="#fff" />
      <path d={DOUBLE_ARCH} fill={C.brand} />
      <path d={TALL_ARCH} fill="#fff" />
      <g className="cat-rises">
        <g className="cat-book-front">
          <g className="cat-book-pose">
            <CatBook x={CAT.x} y={CAT.y} />
          </g>
        </g>
      </g>
      <Butterfly />
    </svg>
  );
};
