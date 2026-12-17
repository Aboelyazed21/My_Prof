import { useEffect, useState } from 'react';

/**
 * Subscribes to a media query and re-renders when it changes.
 * Used to gate the ambient effects so they never run where they do not belong
 * (reduced motion, touch-only devices, narrow screens).
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function useMotionPreferences() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const wideScreen = useMediaQuery('(min-width: 1024px)');
  const smallScreen = useMediaQuery('(max-width: 640px)');

  return { reduced, finePointer, wideScreen, smallScreen };
}

/** True when a WebGL2 context can actually be created on this device. */
export function supportsWebGL2(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!canvas.getContext('webgl2');
  } catch {
    return false;
  }
}

/** Runs a callback once the browser is idle, with a hard timeout fallback. */
export function whenIdle(callback: () => void, timeout = 2500): () => void {
  const idleWindow = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  if (typeof idleWindow.requestIdleCallback === 'function') {
    const id = idleWindow.requestIdleCallback(callback, { timeout });
    return () => idleWindow.cancelIdleCallback?.(id);
  }
  const timer = window.setTimeout(callback, Math.min(timeout, 1200));
  return () => window.clearTimeout(timer);
}
