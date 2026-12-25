import { cn } from '../../lib/cn';
import { Person } from '../auth/Rooms';
import { Button } from '../ui/Button';
import { Burst } from './Doodles';
import { Seen } from './Seen';
import { turn } from './turn';

/* `x` and `y` are the middle of each face, in % of the picture. */
const FACES = [
  {
    x: 50,
    y: 50,
    size: 34,
    wall: '#C5CCFF',
    skin: '#C98A5E',
    shirt: '#4B57D9',
    hair: '#1D2142',
  },
  {
    x: 15,
    y: 23,
    size: 19,
    wall: '#FFE0A0',
    skin: '#7B4A30',
    shirt: '#F0705A',
    hair: '#20120C',
    style: 'bun',
    says: 'Room 204 is free',
    isRight: true,
  },
  {
    x: 83,
    y: 18,
    size: 19,
    wall: '#D5EFE4',
    skin: '#E8B992',
    shirt: '#1F8A66',
    hair: '#F0705A',
    style: 'veil',
    says: 'I saved you a seat',
  },
  { x: 90, y: 60, size: 16, wall: '#FFE0A0', skin: '#8F5A3C', shirt: '#1D2142', hair: '#2A1710' },
  { x: 13, y: 71, size: 20, wall: '#FFD5CC', skin: '#E2AE85', shirt: '#7785FF', hair: '#5B2E1C', style: 'long' },
  {
    x: 73,
    y: 88,
    size: 17,
    wall: '#C5CCFF',
    skin: '#E8B992',
    shirt: '#A8623A',
    hair: '#1B1220',
    says: 'Bringing my notes',
  },
];

const Face = ({ x, y, size, wall, says, isRight, order, ...person }) => (
  <div className="home-face" style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, '--order': order }}>
    <svg viewBox="-32 -34 64 64" className="block rounded-full" style={{ background: wall }}>
      <Person x={0} y={62} {...person} />
    </svg>
    {says && <span className={cn('home-says', isRight && 'is-right max-sm:hidden')}>{says}</span>}
  </div>
);

export const Classmates = () => (
  <section className="bg-surface">
    <Seen className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-14 md:px-8 md:py-24">
      <div>
        <h2 className="enter from-below relative text-3xl font-bold tracking-tight lg:text-4xl" style={turn(3)}>
          <Burst />
          Know who you&apos;re meeting.
        </h2>
        <p className="enter from-below mt-4 max-w-md text-lg text-ink-soft" style={turn(5)}>
          Every session shows who is hosting and who is going, with their program and year. Ask a question in the comments before
          you go, and follow the classmates you work well with.
        </p>
        <div className="enter from-below mt-7" style={turn(7)}>
          <Button to="/signup" variant="secondary" className="hover-fill h-12 px-6">
            Create your profile
          </Button>
        </div>
      </div>
      <div className="relative mx-auto aspect-[6/5] w-full max-w-lg" aria-hidden>
        <div className="home-tilted absolute inset-[9%] rounded-[44px] bg-brand-50" />
        {FACES.map((face, index) => (
          <Face key={`${face.x}-${face.y}`} {...face} order={index} />
        ))}
      </div>
    </Seen>
  </section>
);
