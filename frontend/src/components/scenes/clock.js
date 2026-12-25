import { useEffect, useState } from 'react';

/*
 * The time of day, and the colours the street has then. Pictures have their own small palette;
 * interface colours stay in tailwind.config.js. `blinds` cover the rooms nobody is using.
 */
const SKIES = {
  morning: { sky: '#FFF3D9', ground: '#FFC95C', sun: '#FFC95C', blinds: '#7785FF' },
  afternoon: { sky: '#DDE1FF', ground: '#8E99F0', sun: '#FFD98A', blinds: '#7785FF' },
  evening: { sky: '#FFE1D3', ground: '#E98A70', sun: '#F0705A', blinds: '#5C68E6' },
  night: { sky: '#1D2142', ground: '#353C74', blinds: '#12152E', isDark: true },
};

const readClock = () => {
  const hour = new Date().getHours();
  if (hour < 5) return { period: 'night', greeting: 'Hi' };
  if (hour < 12) return { period: 'morning', greeting: 'Good morning' };
  if (hour < 17) return { period: 'afternoon', greeting: 'Good afternoon' };
  if (hour < 19) return { period: 'evening', greeting: 'Good evening' };
  return { period: 'night', greeting: 'Good evening' };
};

/** The student's own clock: a greeting and the sky to go with it. Moves on while the page is open. */
export const useSky = () => {
  const [now, setNow] = useState(readClock);
  useEffect(() => {
    const interval = setInterval(() => {
      const next = readClock();
      setNow((current) => (current.greeting === next.greeting && current.period === next.period ? current : next));
    }, 60000);
    return () => clearInterval(interval);
  }, []);
  return { greeting: now.greeting, ...SKIES[now.period] };
};
