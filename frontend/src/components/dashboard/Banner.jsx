import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { formatRelativeDay, formatTimeRange, toPreview } from '../../lib/sessions';
import { PauseButton } from '../auth/PauseButton';
import '../auth/authStage.css';
import { StudyHouse } from '../auth/StudyHouse';
import { useCatMotion } from '../auth/useCatMotion';
import { Sky } from '../scenes/Sky';
import { useSky } from '../scenes/clock';
import { Button } from '../ui/Button';

const ROOM_COUNT = 7;

const describeWeek = ({ data, status }) => {
  const count = data.length;
  if (status === 'error') return "Your sessions didn't load, so the house is dark for now.";
  if (status === 'loading' && count === 0) return 'Looking up your study week.';
  if (count === 0) return 'Nothing planned yet. Join a session and the first room lights up.';
  if (count === 1) return 'One session coming up, so one room is lit.';
  return `${count} sessions coming up, so ${count >= ROOM_COUNT ? 'every room is' : `${count} rooms are`} lit.`;
};

const describeNext = (session) => {
  if (session.status === 'ACTIVE') return 'Happening now';
  const day = formatRelativeDay(session)?.toLowerCase();
  return `Next, ${[day, formatTimeRange(session.startTime, session.endTime)].filter(Boolean).join(', ')}`;
};

/** The street with the study house. Needs a `sky-banner` around it. */
export const BannerScene = ({ sky, lit, alive = false }) => (
  <>
    <Sky sky={sky} />
    <div className="banner-front" aria-hidden>
      <StudyHouse
        lit={Math.min(lit, ROOM_COUNT)}
        ground={sky.ground}
        blinds={sky.blinds}
        alive={alive}
        className="banner-house"
      />
    </div>
  </>
);

/**
 * Good morning, and what is next. The sky follows the student's own clock, and the study house
 * has one room lit for each session they have coming up. The cat only moves while it is on screen.
 */
export const Banner = ({ name, upcoming }) => {
  const sky = useSky();
  const ref = useRef(null);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const { isStill, isPaused, isLively, togglePaused } = useCatMotion();
  const next = upcoming.data[0];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={cn('sky-banner arrives', sky.isDark && 'text-white', isLively && isOnScreen && 'is-lively')}>
      <BannerScene sky={sky} lit={upcoming.data.length} alive={isLively && isOnScreen} />
      <div className="banner-text relative flex min-h-60 flex-col items-start justify-between gap-4 p-5 sm:py-6 sm:pl-8 sm:pr-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight max-sm:pr-12 2xl:text-3xl">
            {sky.greeting}
            {name && (
              <>
                , <span className={sky.isDark ? 'text-sun-400' : 'text-brand-600'}>{name}</span>
              </>
            )}
          </h1>
          <p className={cn('mt-1.5', sky.isDark ? 'text-brand-200' : 'text-ink-soft')}>{describeWeek(upcoming)}</p>
          {next && (
            <p className="mt-3 max-sm:max-w-[65%]">
              <span className={cn('block text-sm', sky.isDark ? 'text-brand-200' : 'text-ink-soft')}>{describeNext(next)}</span>
              <Link
                to={`/session/${next.id}`}
                state={{ preview: toPreview(next) }}
                className={cn(
                  'line-clamp-2 font-semibold underline decoration-2 underline-offset-4',
                  sky.isDark
                    ? 'decoration-sun-400 hover:text-sun-400 focus-visible:outline-white'
                    : 'decoration-brand-400 hover:text-brand-700',
                )}
              >
                {next.title}
              </Link>
            </p>
          )}
        </div>
        <Button to="/create-session" icon={PlusIcon} className={sky.isDark ? 'focus-visible:outline-white' : undefined}>
          Host a session
        </Button>
      </div>
      {!isStill && (
        <PauseButton
          isPaused={isPaused}
          onClick={togglePaused}
          isDay={!sky.isDark}
          className="absolute bottom-0 right-0 max-sm:hidden"
        />
      )}
    </section>
  );
};
