import { FileIcon, LockIcon, RestoreIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { CatHead } from '../auth/Cat';
import { Avatar } from '../ui/Avatar';
import { Burst } from './Doodles';
import { Seen } from './Seen';

/* Small pictures of each feature. A `home-bit` pops in when its card has its turn. */

const Bit = ({ order = 0, className, children }) => (
  <div className={cn('home-bit', className)} style={{ '--bit': order }}>
    {children}
  </div>
);

const Slip = ({ className, children }) => (
  <div className={cn('flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold', className ?? 'bg-surface')}>
    {children}
  </div>
);

const Pill = ({ className, children }) => (
  <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', className)}>{children}</span>
);

const SESSION_DAYS = [9, 14, 17];
const Month = () => (
  <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold tabular-nums">
    {Array.from({ length: 21 }, (_, index) => index + 1).map((day) => (
      <span key={day} className="relative flex h-8 w-8 items-center justify-center rounded-full bg-surface text-ink-soft">
        {day}
        {SESSION_DAYS.includes(day) && (
          <Bit
            order={SESSION_DAYS.indexOf(day)}
            className="absolute inset-0 flex items-center justify-center rounded-full bg-brand-600 text-white"
          >
            {day}
          </Bit>
        )}
      </span>
    ))}
  </div>
);

const Reminders = () => (
  <div className="w-full space-y-2.5">
    <Bit>
      <Slip>
        <span className="flex-1">Calculus 2</span>
        <Pill className="bg-brand-50 text-brand-700">Tomorrow</Pill>
      </Slip>
    </Bit>
    <Bit order={2}>
      <Slip>
        <span className="flex-1">Calculus 2</span>
        <Pill className="bg-amber-50 text-amber-600">In 1 hour</Pill>
      </Slip>
    </Bit>
  </div>
);

const Comments = () => (
  <div className="w-full space-y-2.5">
    <Bit className="flex items-end gap-2">
      <Avatar name="Marco Reyes" size="sm" className="bg-surface" />
      <Slip>What should I bring?</Slip>
    </Bit>
    <Bit order={2} className="flex items-end justify-end gap-2">
      <Slip className="bg-brand-600 text-white">Chapter 5, please</Slip>
      <Avatar name="Bea Santos" size="sm" className="bg-surface" />
    </Bit>
  </div>
);

const Files = () => (
  <div className="w-full space-y-2.5">
    {['Chapter 5 notes.pdf', 'Problem set 3.pdf'].map((name, index) => (
      <Bit key={name} order={index * 2}>
        <Slip>
          <FileIcon className="h-5 w-5 text-brand-600" />
          {name}
        </Slip>
      </Bit>
    ))}
  </div>
);

const Following = () => (
  <div className="w-full space-y-2.5">
    {['Aisha Karim', 'Paolo Cruz'].map((name, index) => (
      <Bit key={name} order={index * 2}>
        <Slip>
          <Avatar name={name} size="sm" />
          <span className="flex-1">{name}</span>
          <Pill className="bg-brand-600 text-white">Following</Pill>
        </Slip>
      </Bit>
    ))}
  </div>
);

const Password = () => (
  <div className="flex w-full items-center gap-2.5 rounded-full bg-surface py-2 pl-5 pr-2">
    <span className="flex flex-1 gap-2">
      {Array.from({ length: 6 }, (_, index) => (
        <Bit key={index} order={index * 0.5} className="h-2.5 w-2.5 rounded-full bg-ink" />
      ))}
    </span>
    <Bit order={3} className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white">
      <LockIcon className="h-5 w-5" />
    </Bit>
  </div>
);

const Restored = () => (
  <div className="w-full space-y-2.5">
    <Slip>
      <span className="flex-1">Thermodynamics review</span>
    </Slip>
    <Bit order={1} className="flex justify-end">
      <Pill className="flex items-center gap-1.5 bg-green-600 py-2 text-white">
        <RestoreIcon className="h-4 w-4" />
        Restored
      </Pill>
    </Bit>
  </div>
);

const FEATURES = [
  [Month, 'Your month at a glance', 'The calendar on your dashboard marks every day you have a session.'],
  [Reminders, 'Reminders', 'One the day before and one an hour before, so nobody forgets.'],
  [Comments, 'Comments and replies', 'Ask what to bring, or who still needs help with chapter 5.'],
  [Files, 'Shared files', 'Hosts add notes and problem sets right on the session page.'],
  [Following, 'Classmates to follow', 'Keep track of the people you study well with.'],
  [Password, 'Private sessions', 'Set a password when it is only for your group.'],
  [Restored, 'Second chances', 'Moved a session to trash by mistake? Put it back.'],
];

/**
 * Holds still while you scroll, and the scrolling brings the features past instead. It is
 * all CSS (see `home-features`); where that is not supported the cards are an ordinary grid.
 */
export const Features = () => (
  <section className="home-features">
    <div className="home-features-view">
      <Seen className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <h2 className="enter from-left relative inline-block text-3xl font-bold tracking-tight lg:text-4xl">
          <Burst />
          Everything in one place.
        </h2>
        <ul className="home-cards">
          {FEATURES.map(([Picture, title, text], index) => (
            <li key={title} className="home-card" style={{ '--card': index }}>
              <div className={cn('home-card-picture', index % 2 ? 'bg-amber-50' : 'bg-brand-50')} aria-hidden>
                <Picture />
              </div>
              <div className="px-2 pb-3 pt-5">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-1.5 text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="home-walk" aria-hidden>
          <span className="home-walk-done" />
          <svg viewBox="0 0 37 30" className="home-walk-cat">
            <CatHead x={0} y={0} />
          </svg>
        </div>
      </Seen>
    </div>
  </section>
);
