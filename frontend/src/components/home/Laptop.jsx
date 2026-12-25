import { BellIcon, PlusIcon, SearchIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { todayISO } from '../../lib/dates';
import { sessionDayISO } from '../../lib/sessions';
import { CatHead } from '../auth/Cat';
import { BannerScene } from '../dashboard/Banner';
import '../layout/app.css';
import { Logo } from '../layout/Logo';
import { NAV_ITEMS } from '../layout/navigation';
import { useSky } from '../scenes/clock';
import { SessionRow } from '../sessions/SessionRow';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { MonthCalendar } from '../ui/MonthCalendar';
import { Panel, SectionHeader } from '../ui/Panel';
import { EXAMPLES } from './examples';
import { turn } from './turn';

const SESSIONS = [EXAMPLES.calculus, EXAMPLES.accounting, EXAMPLES.structures];
const DAYS = SESSIONS.map(sessionDayISO);

/** The dashboard, put together from the real components. Keep it in step with DashboardPage. */
const Screen = () => {
  const sky = useSky();
  return (
    <div className="home-screen" inert>
      <div className="relative z-10 flex w-52 shrink-0 flex-col gap-1.5 p-4 text-white max-md:hidden">
        <Logo className="mb-7 px-2" />
        {NAV_ITEMS.map(({ label, to, icon: Icon }, index) => (
          <span
            key={to}
            style={turn(12 + index)}
            className={cn(
              'enter from-left flex h-12 items-center gap-3 px-5 text-sm font-semibold',
              index === 0 ? 'home-nav-pill -mr-4 bg-sun-400 text-ink' : 'text-brand-100',
            )}
          >
            <Icon className="h-5 w-5" />
            {label}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1 bg-canvas px-6 md:rounded-l-2xl">
        <div className="flex h-16 items-center justify-between">
          <span className="flex h-10 w-72 items-center gap-2 rounded-full border border-control bg-surface px-4 text-sm text-ink-faint">
            <SearchIcon className="h-4 w-4" />
            Search sessions or people
          </span>
          <span className="flex items-center gap-4 text-ink-soft">
            <BellIcon className="h-5 w-5" />
            <Avatar name="Bea Santos" />
          </span>
        </div>
        <div className="flex gap-6">
          <div className="min-w-0 flex-1">
            <div className={cn('enter from-below sky-banner mt-4', sky.isDark && 'text-white')} style={turn(13)}>
              <BannerScene sky={sky} lit={SESSIONS.length} />
              <div className="banner-text relative flex min-h-[13.5rem] flex-col items-start justify-between p-6 pr-0">
                <div>
                  <p className="text-2xl font-bold">
                    {sky.greeting}, <span className={sky.isDark ? 'text-sun-400' : 'text-brand-600'}>Bea</span>
                  </p>
                  <p className="mt-1">3 sessions coming up, so 3 rooms are lit.</p>
                </div>
                <Button icon={PlusIcon}>Host a session</Button>
              </div>
            </div>
            <div className="enter from-below mt-6" style={turn(15)}>
              <SectionHeader title="Your sessions" />
              <Panel as="ul" className="divide-y divide-line">
                {SESSIONS.map((session) => (
                  <SessionRow key={session.id} session={session} linked={false} />
                ))}
              </Panel>
            </div>
          </div>
          <div
            style={turn(17)}
            className="enter from-below mt-4 w-80 shrink-0 self-start rounded-2xl bg-brand-100 p-4 max-lg:hidden"
          >
            <div className="rounded-xl bg-surface p-3">
              <MonthCalendar
                month={new Date()}
                onMonthChange={() => {}}
                onSelect={() => {}}
                selected={todayISO()}
                countFor={(day) => DAYS.filter((sessionDay) => sessionDay === day).length}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Swings in as its lid opens, then the cat comes up behind it to read over the top. */
export const Laptop = () => (
  <div className="home-laptop" aria-hidden>
    <div className="home-cat">
      <svg viewBox="0 0 37 30">
        <CatHead x={0} y={0} />
      </svg>
    </div>
    <div className="home-lid">
      <Screen />
    </div>
    <span className="home-paw is-left" />
    <span className="home-paw is-right" />
    <div className="home-deck" />
  </div>
);
