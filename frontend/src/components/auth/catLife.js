/*
 * What the cat does once it has settled on the roof. It reads and turns pages, looks around,
 * plays with a passing butterfly, follows the mouse, and hides behind its book while someone
 * types a password. Positions are in the units of the StudyHouse viewBox.
 */

const EYES = { x: 58.6, y: 1.8 };
/** How far the pupils can move before leaving the eye. */
const REACH = { x: 8, y: 6 };

/** Where the butterfly is at each second: in from the right, a rest on the roof, out to the left. */
const FLIGHT = [
  [0, 150, -14],
  [1.6, 97, -16],
  [2.3, 83, -9],
  [3, 82, -10],
  [3.4, 90, -22],
  [4.2, 66, -22],
  [5, 46, -17],
  [5.9, 19.5, -2.6],
  [7.6, 19.5, -2.6],
  [9, -22, -20],
  [10.6, -100, -16],
];
const SWAT_AT = 2.7;
const RESTS = [5.9, 7.6];

const between = (min, max) => min + Math.random() * (max - min);
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

const flightPosition = (time) => {
  const next = Math.max(
    1,
    FLIGHT.findIndex(([at]) => at > time),
  );
  const [t0, x0, y0] = FLIGHT[next - 1];
  const [t1, x1, y1] = FLIGHT[next];
  const part = (time - t0) / (t1 - t0);
  const eased = part * part * (3 - 2 * part);
  const isResting = time >= RESTS[0] && time <= RESTS[1];
  const flutter = isResting ? 0 : 1;
  return {
    x: x0 + (x1 - x0) * eased + Math.sin(time * 6.3) * 0.8 * flutter,
    y: y0 + (y1 - y0) * eased + Math.sin(time * 9) * 1.2 * flutter,
    isResting,
  };
};

/** Starts the cat's day inside a StudyHouse svg. Returns a function that stops it and puts everything back. */
export const bringCatToLife = (svg) => {
  const part = (name) => svg.querySelector(`.${name}`);
  const head = part('cat-head-pose');
  const eyes = head.querySelector('.cat-eyes');
  const pupils = head.querySelector('.cat-pupils');
  const book = part('cat-book-pose');
  const page = book.querySelector('.cat-page');
  const paw = part('cat-paw');
  const butterfly = part('butterfly');

  let isAlive = true;
  let isHiding = false;
  let watchingUntil = 0;
  let typedAt = -Infinity;
  const timers = new Set();

  const sleep = (ms) =>
    new Promise((resolve) => {
      const timer = setTimeout(() => {
        timers.delete(timer);
        resolve();
      }, ms);
      timers.add(timer);
    });

  const look = (x, y, ms = 250) => {
    pupils.style.transition = `transform ${ms}ms ease-in-out`;
    pupils.style.transform = `translate(${x}px, ${y}px)`;
  };
  /** A look of its own accord, which gives way to whatever it is watching. */
  const glance = (...args) => {
    if (performance.now() > watchingUntil) look(...args);
  };
  const lookTowards = (dx, dy, near, ms) => {
    const distance = Math.hypot(dx, dy) || 1;
    const strength = Math.min(1, distance / near);
    look((dx / distance) * REACH.x * strength, (dy / distance) * REACH.y * strength, ms);
  };
  const blink = () =>
    !isHiding && eyes.animate([{ transform: 'none' }, { transform: 'scaleY(0.08)' }, { transform: 'none' }], { duration: 190 });

  const poseHead = (transform, ms = 300) => {
    if (isHiding) return;
    head.style.transition = `transform ${ms}ms ease-out`;
    head.style.transform = transform;
  };

  const read = async () => {
    for (let line = 0; line < 3 && isAlive; line += 1) {
      glance(-6, 3 + line, 220);
      await sleep(320);
      glance(6, 3 + line, 1100);
      await sleep(1150);
    }
    page.animate(
      [
        { visibility: 'visible', transform: 'none' },
        { visibility: 'visible', transform: 'scaleX(0.05) skewY(-14deg)', offset: 0.5 },
        { visibility: 'visible', transform: 'scaleX(-1)' },
      ],
      { duration: 620, easing: 'ease-in-out' },
    );
    glance(-6, 3, 600);
    await sleep(700);
    blink();
  };

  const lookAround = async () => {
    glance(-8, 2);
    poseHead('rotate(-4deg)');
    await sleep(between(900, 1500));
    blink();
    await sleep(500);
    glance(7, -3, 400);
    poseHead('rotate(4deg)', 450);
    await sleep(between(900, 1500));
    poseHead('none');
    glance(0, 0);
    blink();
    await sleep(500);
  };

  const swat = () => {
    if (isHiding) return;
    poseHead('translateY(-2.5px) rotate(6deg)', 140);
    book.classList.add('is-one-pawed');
    paw.animate(
      [
        { transform: 'translateY(26px)' },
        { transform: 'translateY(0) rotate(-10deg)', offset: 0.35, easing: 'ease-in-out' },
        { transform: 'translateY(-1px) rotate(16deg)', offset: 0.6 },
        { transform: 'translateY(26px)' },
      ],
      { duration: 620, easing: 'ease-out' },
    ).onfinish = () => book.classList.remove('is-one-pawed');
  };

  const play = () =>
    new Promise((resolve) => {
      let start;
      let hasSwatted = false;
      const frame = (now) => {
        start ??= now;
        const time = (now - start) / 1000;
        if (!isAlive || time >= FLIGHT.at(-1)[0]) {
          butterfly.style.visibility = '';
          poseHead('none');
          resolve();
          return;
        }
        const { x, y, isResting } = flightPosition(time);
        butterfly.style.visibility = 'visible';
        butterfly.style.transform = `translate(${x}px, ${y}px)`;
        butterfly.classList.toggle('is-resting', isResting);

        lookTowards(x - EYES.x, y - EYES.y, 14, 90);
        if (time >= SWAT_AT && !hasSwatted) {
          hasSwatted = true;
          swat();
        } else if (time < SWAT_AT || time > SWAT_AT + 0.6) {
          poseHead(`rotate(${clamp((x - EYES.x) * 0.16, 6)}deg)`, 200);
        }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });

  const hide = (shouldHide) => {
    if (shouldHide === isHiding) return;
    isHiding = false;
    poseHead(shouldHide ? 'translateY(7.8px)' : 'none', 260);
    isHiding = shouldHide;
    book.style.transition = 'transform 260ms ease-out';
    book.style.transform = shouldHide ? 'translateY(-2.5px)' : 'none';
    eyes.style.transform = shouldHide ? 'scaleY(0.55)' : 'none';
  };

  const onPointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const box = eyes.getBoundingClientRect();
    watchingUntil = performance.now() + 1500;
    lookTowards(event.clientX - (box.left + box.width / 2), event.clientY - (box.top + box.height / 2), 160, 120);
  };
  const onFocusIn = (event) => hide(event.target.name === 'password');
  const onFocusOut = () => hide(false);
  const onInput = () => {
    typedAt = performance.now();
  };

  const isTyping = () => performance.now() - typedAt < 5000;
  const isShown = () => svg.getBoundingClientRect().width > 0;

  const live = async () => {
    // Let the entrance finish first.
    await Promise.allSettled(svg.getAnimations({ subtree: true }).map((animation) => animation.finished));
    if (!isAlive) return;

    svg.classList.add('cat-lives');
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    document.addEventListener('input', onInput);
    hide(document.activeElement?.name === 'password');

    const day = [read, play, read, lookAround, read, read, lookAround];
    for (let hour = 0; isAlive; hour = (hour + 1) % day.length) {
      const activity = day[hour];
      // No butterflies while someone is busy typing.
      if (isShown() && !(activity === play && (isTyping() || isHiding))) await activity();
      await sleep(between(500, 1400));
    }
  };
  live();

  return () => {
    isAlive = false;
    timers.forEach(clearTimeout);
    document.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('focusin', onFocusIn);
    document.removeEventListener('focusout', onFocusOut);
    document.removeEventListener('input', onInput);
    svg.classList.remove('cat-lives');
    book.classList.remove('is-one-pawed');
    [head, book, eyes, pupils, butterfly].forEach((element) => element.removeAttribute('style'));
  };
};
