import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './nightfall.css';

/** The three places in AcadeMeet, how to tell they are on screen, and the sky on the way there. */
const HOME = { page: '[data-home]', sky: 'morning' };
const AUTH = { page: '.auth-stage', sky: 'night' };
const APP = { page: '[data-app-shell]', sky: 'dawn' };
const PLACES = { '/': HOME, '/login': AUTH, '/signup': AUTH };

/** How long the app's own parts have to come in after logging in; see app.css. */
const ARRIVAL = 2400;

/** The router draws the next page a moment after navigate(); the transition has to wait for it. */
const waitFor = (selector) =>
  new Promise((resolve) => {
    if (document.querySelector(selector)) {
      resolve();
      return;
    }
    const observer = new MutationObserver(() => {
      if (document.querySelector(selector)) finish();
    });
    const timer = setTimeout(finish, 1500);
    function finish() {
      clearTimeout(timer);
      observer.disconnect();
      resolve();
    }
    observer.observe(document.body, { childList: true, subtree: true });
  });

/**
 * Goes between the daytime home page, the night street of login and signup, and the app.
 * Night spreads out from `element`, the button that was pressed; on the way back it shrinks
 * into it again. Logging in, it is the day that spreads, and the study house flies over to
 * the dashboard.
 * Without View Transitions, or with reduced motion, it is an ordinary page change.
 */
export const useNightfall = () => {
  const navigate = useNavigate();
  return useCallback(
    (to, element, options) => {
      const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || isStill) {
        navigate(to, options);
        return;
      }
      const root = document.documentElement;
      const box = element.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      root.style.setProperty('--night-x', `${x}px`);
      root.style.setProperty('--night-y', `${y}px`);
      root.style.setProperty('--night-reach', `${Math.ceil(reach)}px`);
      const { page, sky } = PLACES[to] ?? APP;
      root.dataset.sky = sky;
      const house = { '/dashboard': '.auth-house', '/login': '.banner-house' }[to];
      if (house && document.querySelector(house)) root.dataset.house = '';
      if (page === APP.page) {
        root.dataset.arriving = '';
        setTimeout(() => delete root.dataset.arriving, ARRIVAL);
      }

      const transition = document.startViewTransition(async () => {
        navigate(to, options);
        await waitFor(page);
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      // Skipped, for example because the tab was hidden: the page has still changed.
      transition.ready.catch(() => {});
      transition.finished.finally(() => {
        delete root.dataset.sky;
        delete root.dataset.house;
      });
    },
    [navigate],
  );
};

/** For `onClickCapture` on a page: sends its ordinary links to `paths` through the transition. */
export const useNightfallLinks = (paths) => {
  const goTo = useNightfall();
  return (event) => {
    const link = event.target.closest('a[href]');
    const isPlainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    const path = link?.getAttribute('href');
    if (!isPlainClick || !paths.includes(path)) return;
    event.preventDefault();
    goTo(path, link);
  };
};
