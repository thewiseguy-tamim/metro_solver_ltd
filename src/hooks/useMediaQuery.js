// src/hooks/useMediaQuery.js
import { useEffect, useState } from 'react';

/**
 * useMediaQuery
 * Subscribe to a CSS media query and return whether it currently matches.
 * Safe for SSR: initializes to false and updates on client.
 *
 * Example:
 * const isDesktop = useMediaQuery('(min-width: 1024px)');
 */
export default function useMediaQuery(query) {
  const getMatch = () => {
    if (typeof window === 'undefined' || !query) return false;
    return window.matchMedia(query).matches;
  };

  const [matches, setMatches] = useState(getMatch);

  useEffect(() => {
    if (typeof window === 'undefined' || !query) return;

    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);

    // Set current on mount (in case query changed)
    setMatches(mql.matches);

    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
    } else {
      // Safari/older browsers
      mql.addListener(onChange);
    }

    return () => {
      if (mql.removeEventListener) {
        mql.removeEventListener('change', onChange);
      } else {
        mql.removeListener(onChange);
      }
    };
  }, [query]);

  return matches;
}