import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { Moon, NightSky } from '../auth/NightSky';
import { PauseButton } from '../auth/PauseButton';
import { StudyHouse } from '../auth/StudyHouse';
import { useCatMotion } from '../auth/useCatMotion';
import { Logo } from '../layout/Logo';
import { Button } from '../ui/Button';
import { Seen } from './Seen';
import { turn } from './turn';

const footerLink =
  'inline-flex h-11 items-center text-brand-200 underline-offset-4 hover:text-white hover:underline focus-visible:outline-white';

const FOOTER_LINKS = [
  ['#how', 'How it works'],
  ['#questions', 'Questions'],
  ['/login', 'Log in'],
  ['/signup', 'Sign up'],
];
const ROOM_COUNT = 7;

/** The same street after dark. The cat only moves while it is on screen. */
export const NightEnding = () => {
  const ref = useRef(null);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [lit, setLit] = useState(0);
  const { isStill, isPaused, isLively, togglePaused } = useCatMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // The rooms light up one after another, starting when the house comes into view.
  const [isEvening, setIsEvening] = useState(false);
  const startEvening = useCallback(() => setIsEvening(true), []);
  useEffect(() => {
    if (!isEvening || lit === ROOM_COUNT) return undefined;
    const timer = setTimeout(() => setLit(lit + 1), lit === 0 ? 500 : 190);
    return () => clearTimeout(timer);
  }, [isEvening, lit]);

  return (
    <div className="bg-surface">
      <section ref={ref} className={cn('home-night', isLively && isOnScreen && 'is-lively')}>
        <NightSky />
        <Seen onSeen={startEvening} margin="-35%">
          <Moon className="enter from-below is-slow absolute right-[8%] top-10 h-12 w-12 md:h-20 md:w-20" />
          <div className="relative z-10 mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-28">
            <h2 className="enter from-left max-w-xl text-4xl font-bold tracking-tight max-lg:max-w-xs xl:text-5xl">
              Good company for hard subjects.
            </h2>
            <div className="enter from-left mt-7" style={turn(3)}>
              <Button to="/signup" className="hover-fill is-lamp h-12 px-7 focus-visible:outline-white">
                Create your account
              </Button>
            </div>
          </div>
        </Seen>
        <StudyHouse lit={lit} alive={isLively && isOnScreen} className="home-house" />
        {!isStill && <PauseButton isPaused={isPaused} onClick={togglePaused} className="absolute bottom-0 right-3" />}
      </section>
      <footer className="bg-ink text-white">
        <Seen
          margin="0px"
          className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8"
        >
          <Logo className="enter from-below" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 text-sm">
            {FOOTER_LINKS.map(([to, label], index) => (
              <span key={to} className="enter from-below" style={turn(2 + index)}>
                {to.startsWith('#') ? (
                  <a href={to} className={footerLink}>
                    {label}
                  </a>
                ) : (
                  <Link to={to} className={footerLink}>
                    {label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        </Seen>
      </footer>
    </div>
  );
};
