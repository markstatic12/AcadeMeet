import { useState } from 'react';

const CAT_PAUSED_KEY = 'academeet:cat-paused';
const prefersStillness = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Whether the cat and the stars may move, and the choice to pause them, remembered between visits. */
export const useCatMotion = () => {
  const [isStill] = useState(prefersStillness);
  const [isPaused, setIsPaused] = useState(() => localStorage.getItem(CAT_PAUSED_KEY) === 'yes');

  const togglePaused = () => {
    localStorage.setItem(CAT_PAUSED_KEY, isPaused ? 'no' : 'yes');
    setIsPaused(!isPaused);
  };

  return { isStill, isPaused, isLively: !isStill && !isPaused, togglePaused };
};
