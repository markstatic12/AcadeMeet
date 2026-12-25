import { useCallback, useEffect, useRef, useState } from 'react';
import { openCache, readCache } from '../lib/screenCache';
import logger from '../utils/logger';

/**
 * Run an async loader and track its state. Wrap `load` in useCallback, or define it
 * outside the component. Late answers to an earlier request are ignored.
 *
 * With a `key`, the last answer is shown straight away and replaced once the new one arrives,
 * so a screen that was open before never goes back to its loading state.
 */
export const useLoad = (load, initialData = null, key = null) => {
  const [state, setState] = useState(() => {
    const known = readCache(key);
    return known === undefined ? { data: initialData, status: 'loading' } : { data: known, status: 'ready' };
  });
  const latest = useRef(0);
  const firstData = useRef(initialData);

  const reload = useCallback(async () => {
    const request = ++latest.current;
    const write = openCache();
    const known = key ? readCache(key) : undefined;
    if (known !== undefined) setState({ data: known, status: 'ready' });
    else setState((s) => ({ data: key ? firstData.current : s.data, status: 'loading' }));

    try {
      const data = await load();
      if (key) write(key, data);
      if (request === latest.current) setState({ data, status: 'ready' });
    } catch (error) {
      logger.error('Load failed:', error);
      // What is on screen is better than an error in its place.
      if (request === latest.current && known === undefined) setState((s) => ({ ...s, status: 'error' }));
    }
  }, [load, key]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { ...state, reload };
};
