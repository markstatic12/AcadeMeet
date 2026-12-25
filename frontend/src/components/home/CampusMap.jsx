import { useState } from 'react';
import { SearchIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { useNightfall } from '../../lib/nightfall';
import { Coffee, Library, PlantRoom, Whiteboard } from '../auth/Rooms';
import { SessionRow } from '../sessions/SessionRow';
import { EXAMPLES } from './examples';
import { Burst } from './Doodles';
import { Seen } from './Seen';
import { turn } from './turn';

const C = { land: '#E1E5FF', building: '#C5CCFF', roof: '#D3D9FF', tree: '#A9B3FF', path: '#FFFFFF', wall: '#FFD98A' };

/** Where each pin points, in % of the map, and which part of the room it shows. */
const PINS = [
  { id: 'calculus', Scene: Library, x: 47, y: 43, top: 112 },
  { id: 'accounting', Scene: Coffee, x: 17, y: 37, top: 112 },
  { id: 'structures', Scene: Whiteboard, x: 81, y: 33, top: 105 },
  { id: 'thermo', Scene: PlantRoom, x: 74, y: 69, top: 112 },
];

const TREES = [
  [48, 60, 13],
  [70, 48, 10],
  [262, 42, 12],
  [330, 62, 10],
  [520, 52, 13],
  [40, 250, 12],
  [62, 272, 9],
  [205, 262, 11],
  [352, 226, 12],
  [372, 242, 9],
  [528, 238, 12],
  [330, 352, 11],
  [30, 372, 13],
  [236, 372, 10],
  [530, 360, 11],
];

const Campus = () => (
  <svg viewBox="0 0 560 420" className="block w-full" aria-hidden>
    <rect width="560" height="420" rx="44" fill={C.land} />
    <g fill="none" stroke={C.path} strokeWidth="16" strokeLinecap="round">
      <path d="M0 200C90 170 150 220 262 200S450 150 560 178" />
      <path d="M140 0C150 90 120 150 150 205S190 330 170 420" />
      <path d="M392 0C380 70 410 120 400 172S430 320 410 420" />
    </g>
    <g fill={C.building}>
      <rect x="60" y="84" width="66" height="78" rx="12" />
      <rect x="196" y="84" width="134" height="88" rx="14" />
      <rect x="424" y="66" width="104" height="80" rx="14" />
      <rect x="440" y="244" width="66" height="84" rx="14" />
    </g>
    <g fill={C.roof}>
      <rect x="70" y="94" width="46" height="58" rx="7" />
      <rect x="208" y="96" width="50" height="64" rx="7" />
      <rect x="268" y="96" width="50" height="64" rx="7" />
      <rect x="436" y="78" width="80" height="56" rx="7" />
      <rect x="451" y="255" width="44" height="62" rx="7" />
    </g>
    <g fill="none" stroke={C.building}>
      <ellipse cx="290" cy="300" rx="72" ry="40" strokeWidth="14" />
      <ellipse cx="86" cy="326" rx="36" ry="24" fill={C.building} strokeWidth="0" />
    </g>
    {TREES.map(([x, y, r]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={C.tree} />
    ))}
  </svg>
);

const Pin = ({ id, Scene, x, y, top, index, isSelected, onSelect }) => (
  <button
    type="button"
    aria-pressed={isSelected}
    aria-label={`${EXAMPLES[id].title}, ${EXAMPLES[id].location}`}
    onClick={() => onSelect(id)}
    style={{ left: `${x}%`, top: `${y}%`, '--order': index }}
    className={cn('home-pin', isSelected && 'is-selected')}
  >
    <svg viewBox="-10 -10 151 182" aria-hidden>
      <path d="M65.500 170L40 126H91Z" fill={isSelected ? '#4B57D9' : '#fff'} />
      <circle cx="65.500" cy="65.500" r="75" fill={isSelected ? '#4B57D9' : '#fff'} />
      <clipPath id={`pin-${id}`}>
        <circle cx="65.500" cy="65.500" r="65" />
      </clipPath>
      <g clipPath={`url(#pin-${id})`}>
        <rect width="131" height="131" fill={C.wall} />
        <g transform={`translate(0 ${-top})`}>
          <Scene />
        </g>
      </g>
    </svg>
  </button>
);

const SUBJECTS = ['Calculus 2', 'Data structures', 'Accounting'];

export const FindSection = () => {
  const goTo = useNightfall();
  const [selected, setSelected] = useState('calculus');

  const search = (query, button) =>
    goTo('/signup', button, { state: { from: query ? `/search?q=${encodeURIComponent(query)}` : '/search' } });

  const handleSubmit = (event) => {
    event.preventDefault();
    search(new FormData(event.currentTarget).get('q').trim(), event.currentTarget.querySelector('button'));
  };

  return (
    <Seen
      as="section"
      id="find"
      className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-14 md:px-8 md:py-24"
    >
      <div className="home-map max-md:order-2">
        <div className="relative">
          <Campus />
          {PINS.map((pin, index) => (
            <Pin key={pin.id} {...pin} index={index} isSelected={pin.id === selected} onSelect={setSelected} />
          ))}
        </div>
        <div className="relative mx-3 -mt-10 overflow-hidden rounded-lg border border-line bg-surface sm:mx-8" aria-live="polite">
          <ul key={selected} className="animate-fade">
            <SessionRow session={EXAMPLES[selected]} linked={false} />
          </ul>
        </div>
        <p className="mt-3 text-center text-sm text-ink-faint">Example sessions. Choose a pin to see another.</p>
      </div>
      <div>
        <h2 className="enter from-far-right relative text-3xl font-bold tracking-tight lg:text-4xl" style={turn(9)}>
          <Burst />
          Someone is already studying that.
        </h2>
        <p className="enter from-far-right mt-4 text-lg text-ink-soft" style={turn(11)}>
          Search by subject or name, then narrow it down by day and time. Every session tells you where to go and how many have
          joined.
        </p>
        <form onSubmit={handleSubmit} role="search" className="relative mt-7">
          <label htmlFor="home-search" className="enter from-right mb-1.5 block text-sm font-semibold" style={turn(12)}>
            What are you studying?
          </label>
          <div className="home-search relative">
            <input id="home-search" name="q" type="search" autoComplete="off" className="control h-14 rounded-full pl-6 pr-16" />
            <button
              type="submit"
              aria-label="Search sessions"
              title="Search sessions"
              className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full hover-fill is-ink bg-brand-600 text-white transition-colors"
            >
              <SearchIcon className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUBJECTS.map((subject, index) => (
            <button
              key={subject}
              style={turn(17 + index)}
              type="button"
              onClick={(event) => search(subject, event.currentTarget)}
              className="enter from-below hover-fill h-11 rounded-full bg-brand-50 px-4 text-sm font-semibold text-brand-700 transition-colors"
            >
              {subject}
            </button>
          ))}
        </div>
        <p className="enter from-below mt-3 text-sm text-ink-faint" style={turn(20)}>
          You&apos;ll sign up or log in first, then go straight to your results.
        </p>
      </div>
    </Seen>
  );
};
