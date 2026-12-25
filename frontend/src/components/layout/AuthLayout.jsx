import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { useNightfallLinks } from '../../lib/nightfall';
import { AuthSwitch } from '../auth/AuthSwitch';
import { DayStreet, Sun } from '../auth/DayStreet';
import { FishStars, Moon, NightSky } from '../auth/NightSky';
import { PauseButton } from '../auth/PauseButton';
import { StudyHouse } from '../auth/StudyHouse';
import { useCatMotion } from '../auth/useCatMotion';
import '../auth/authStage.css';
import { Logo } from './Logo';

/** The cat makes its entrance once per visit. */
let catHasArrived = false;

/**
 * The street that login and signup share. It stays in place between the two, so the card
 * can slide across instead of the page being replaced. The pages fill it through AuthView.
 */
export const AuthLayout = () => {
  const { pathname } = useLocation();
  const [sky, setSky] = useState(null);
  const [stage, setStage] = useState({ lit: undefined, isMidway: false });
  const { isStill, isPaused, isLively, togglePaused } = useCatMotion();
  const [intro, setIntro] = useState(!catHasArrived && !isPaused);

  const handleLinks = useNightfallLinks(['/']);

  const handlePause = () => {
    togglePaused();
    setIntro(false);
  };

  useEffect(() => {
    catHasArrived = true;
  }, []);

  return (
    <div
      onClickCapture={handleLinks}
      className={cn('auth-stage', pathname === '/signup' && 'is-signup', stage.isMidway && 'is-midway', isLively && 'is-lively')}
    >
      <div className="auth-street">
        <div className="auth-scene">
          <NightSky />
          <div className="auth-beside auth-far">
            <Moon className="absolute right-5 top-3 h-8 w-8 md:max-lg:hidden lg:right-[8%] lg:top-[8%] lg:h-20 lg:w-20" />
            <FishStars className="absolute left-[5%] top-[38%] w-28 max-lg:hidden" />
          </div>
          <div className="auth-beside">
            <Link to="/" className="relative z-10 ml-5 mt-3 inline-block rounded-full focus-visible:outline-white md:hidden">
              <Logo />
            </Link>
            <div ref={setSky} aria-hidden className="relative z-10 px-5 max-md:pt-2 md:px-10 md:pt-12 lg:px-14" />
            <StudyHouse lit={stage.lit} intro={intro} alive={isLively} className="auth-house" />
            {!isStill && (
              <PauseButton
                isPaused={isPaused}
                onClick={handlePause}
                className="auth-pause absolute bottom-6 right-1 md:bottom-2 md:right-3"
              />
            )}
          </div>
        </div>

        <main className="auth-panel">
          <div aria-hidden className="auth-day">
            <DayStreet intro={intro} />
          </div>
          <div className="relative flex items-center justify-between pt-6 max-md:hidden">
            <Link to="/" className="rounded-full">
              <Logo />
            </Link>
            <Sun className="h-10 w-10" />
          </div>
          <div className="relative flex flex-1 flex-col pb-4 pt-5 md:justify-center md:pb-6 md:pt-2">
            {!stage.isMidway && <AuthSwitch current={pathname} className="mb-5 shrink-0 md:mb-7" />}
            <Outlet context={{ sky, setStage }} />
          </div>
        </main>
      </div>
    </div>
  );
};
