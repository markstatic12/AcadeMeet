/*
 * Going from one app screen to another. The sidebar and top bar stay where they are while the
 * page between them changes, and the picture or date of a session that was pressed travels to
 * its place on the session screen. The styles are in components/layout/app.css.
 */
let arrive = null;

const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** AppLayout says the next screen is drawn. Returns whether a turn was waiting for it. */
export const pageArrived = () => {
  const wasTurning = Boolean(arrive);
  arrive?.();
  arrive = null;
  return wasTurning;
};

/** For screens reached without pressing a link, such as with the browser's back button. */
export const enterPage = (element) => {
  if (isStill()) return;
  element.animate([{ opacity: 0, transform: 'translateY(10px)' }, {}], {
    duration: 260,
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  });
};

const isPlainClick = (event) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && !event.defaultPrevented;

let isPassingOn = false;

/** For `onClickCapture` around the app: every ordinary link to another screen turns the page. */
export const turnOnLinks = (event) => {
  const link = event.target.closest?.('a[href^="/"]');
  if (isPassingOn || !link || link.target || !isPlainClick(event) || !document.startViewTransition || isStill()) return;
  if (link.pathname === window.location.pathname) return;

  event.preventDefault();
  event.stopPropagation();
  const root = document.documentElement;
  const travellers = [...(link.closest('[data-session]')?.querySelectorAll('[data-travels]') ?? [])];
  travellers.forEach((element) => {
    element.style.viewTransitionName = `session-${element.dataset.travels}`;
  });
  root.dataset.turn = '';

  const transition = document.startViewTransition(
    () =>
      new Promise((resolve) => {
        travellers.forEach((element) => element.style.removeProperty('view-transition-name'));
        arrive = resolve;
        setTimeout(resolve, 800);
        // The link does its own work, with its own state and handlers.
        isPassingOn = true;
        link.click();
        isPassingOn = false;
      }),
  );
  transition.ready.catch(() => {});
  transition.finished.finally(() => {
    // A second press may have started another turn already.
    if (!arrive) delete root.dataset.turn;
  });
};
