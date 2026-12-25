import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SettingsIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { Hills } from '../auth/NightSky';
import { Logo } from './Logo';
import { NAV_ITEMS, isCurrent } from './navigation';

const SETTINGS = { label: 'Settings', to: '/settings', icon: SettingsIcon };

const SidebarLink = ({ item, active, order }) => (
  <Link
    to={item.to}
    aria-current={active ? 'page' : undefined}
    style={{ '--order': order }}
    className={cn(
      'arrives is-nav relative flex h-12 items-center gap-3 rounded-l-full px-5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-white',
      active ? 'text-ink' : 'text-brand-100 hover:bg-brand-600 hover:text-white',
    )}
  >
    <item.icon className="h-5 w-5" aria-hidden />
    {item.label}
  </Link>
);

/** Where the current link is, so that the yellow pill can slide to it. */
const usePillTop = (pathname) => {
  const navRef = useRef(null);
  const [top, setTop] = useState(null);
  useLayoutEffect(() => {
    setTop(navRef.current.querySelector('[aria-current]')?.offsetTop ?? null);
  }, [pathname]);
  return [navRef, top];
};

export const Sidebar = () => {
  const { pathname } = useLocation();
  const [navRef, pillTop] = usePillTop(pathname);

  return (
    <aside className="app-sidebar sticky top-0 z-20 hidden h-dvh w-60 shrink-0 flex-col bg-brand-700 text-white lg:flex">
      <Link to="/dashboard" className="mx-4 mb-9 mt-5 flex h-11 items-center rounded-full px-3 focus-visible:outline-white">
        <Logo />
      </Link>
      <nav ref={navRef} aria-label="Main" className="relative z-10 ml-4 flex flex-col gap-1.5">
        {pillTop !== null && <span className="nav-pill" style={{ transform: `translateY(${pillTop}px)` }} aria-hidden />}
        {NAV_ITEMS.map((item, index) => (
          <SidebarLink key={item.to} item={item} order={index} active={isCurrent(item, pathname)} />
        ))}
        <div className="my-4 mr-4 border-t border-brand-600" />
        <SidebarLink item={SETTINGS} order={NAV_ITEMS.length} active={isCurrent(SETTINGS, pathname)} />
      </nav>
      <svg viewBox="0 34 90 46" className="absolute inset-x-0 bottom-0 w-full text-brand-600" aria-hidden>
        <Hills far="#414CC8" near="currentColor" />
      </svg>
      {/* Round the page's own corners against the sidebar. */}
      {['top-0', 'bottom-0 -scale-y-100'].map((corner) => (
        <svg key={corner} viewBox="0 0 28 28" className={cn('absolute left-full h-7 w-7 text-brand-700', corner)} aria-hidden>
          <path d="M0 0H28A28 28 0 0 0 0 28Z" fill="currentColor" />
        </svg>
      ))}
    </aside>
  );
};

export const BottomNav = () => {
  const { pathname } = useLocation();
  const current = NAV_ITEMS.findIndex((item) => isCurrent(item, pathname));

  return (
    <nav
      aria-label="Main"
      className="app-bottomnav fixed inset-x-0 bottom-0 z-30 rounded-t-xl bg-brand-700 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="relative mx-auto grid max-w-md grid-cols-4">
        {current >= 0 && (
          <span
            aria-hidden
            className="absolute left-0 top-2 flex w-1/4 justify-center transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${current * 100}%)` }}
          >
            <span className="h-8 w-16 rounded-full bg-sun-400" />
          </span>
        )}
        {NAV_ITEMS.map((item, index) => (
          <Link
            key={item.to}
            to={item.to}
            aria-current={index === current ? 'page' : undefined}
            className="relative flex h-[4.25rem] flex-col items-center gap-1.5 pt-3.5 text-xs font-semibold text-white focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            <item.icon
              className={cn('h-5 w-5 transition-colors', index === current ? 'text-ink' : 'text-brand-100')}
              aria-hidden
            />
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};
