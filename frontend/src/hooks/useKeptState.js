import { useCallback, useState } from 'react';
import { readCache, writeCache } from '../lib/screenCache';

/** useState that is still there when the student comes back to the screen, such as a chosen tab. Without a `key` it is plain useState. */
export const useKeptState = (key, initial) => {
  const [value, setValue] = useState(() => readCache(key) ?? initial);

  const setKept = useCallback(
    (next) =>
      setValue((current) => {
        const result = typeof next === 'function' ? next(current) : next;
        if (key) writeCache(key, result);
        return result;
      }),
    [key],
  );
  return [value, setKept];
};
