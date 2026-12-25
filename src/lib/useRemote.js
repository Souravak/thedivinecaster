import { useEffect, useState } from 'react';

const cache = new Map();

// Loads once per visit and shares the result between pages.
export function useRemote(key, load) {
  const [state, setState] = useState({ status: 'loading', data: null });
  useEffect(() => {
    let live = true;
    if (!cache.has(key)) cache.set(key, load());
    cache.get(key).then(
      (data) => live && setState({ status: 'ready', data }),
      (error) => {
        cache.delete(key);
        console.warn(`Could not load ${key}:`, error.code || error.message);
        if (live) setState({ status: 'error', data: null });
      },
    );
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return state;
}

export const forget = (key) => cache.delete(key);
