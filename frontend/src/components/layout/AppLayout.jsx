import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { enterPage, pageArrived, turnOnLinks } from '../../lib/pageTurn';
import './app.css';
import { BottomNav, Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

/** Starts each new screen at the top, and returns to where you were when going back. */
const useScrollMemory = (key, pathname) => {
  const isBack = useNavigationType() === 'POP';
  const places = useRef(new Map());
  const current = useRef({ key, pathname });

  useEffect(() => {
    const { scrollRestoration } = window.history;
    window.history.scrollRestoration = 'manual';
    const remember = () => places.current.set(current.current.key, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    return () => {
      window.history.scrollRestoration = scrollRestoration;
      window.removeEventListener('scroll', remember);
    };
  }, []);

  useLayoutEffect(() => {
    const isNewScreen = pathname !== current.current.pathname;
    current.current = { key, pathname };
    if (isNewScreen) window.scrollTo(0, isBack ? (places.current.get(key) ?? 0) : 0);
  }, [key, pathname, isBack]);
};

/** Frame around every signed-in screen. */
export const AppLayout = () => {
  const { key, pathname } = useLocation();
  const mainRef = useRef(null);
  const shown = useRef(pathname);
  useScrollMemory(key, pathname);

  useLayoutEffect(() => {
    const isNewScreen = shown.current !== pathname;
    shown.current = pathname;
    if (!pageArrived() && isNewScreen) enterPage(mainRef.current);
  }, [key, pathname]);

  return (
    <div className="flex min-h-dvh" data-app-shell onClickCapture={turnOnLinks}>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-surface px-4 py-3 font-semibold text-brand-600 shadow-pop focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main
          id="main"
          ref={mainRef}
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl flex-1 px-4 pb-28 pt-5 outline-none sm:px-8 lg:pb-6"
        >
          <Outlet />
        </main>
      </div>
      <BottomNav />
    </div>
  );
};
