import React, { Suspense, lazy, useEffect, useState } from 'react';
import { supportsWebGL2, useMotionPreferences, whenIdle } from '../../hooks/useMotionPreferences';

const SplashCursor = lazy(() => import('./SplashCursor'));

/**
 * Ambient fluid cursor (ReactBits SplashCursor).
 *
 * Desktop only: it needs a real hovering pointer, a wide screen and a GPU that
 * can give us WebGL2. On phones, tablets, reduced-motion settings or machines
 * without WebGL2 it renders nothing at all, so the page behaves exactly as before.
 * The chunk is loaded after first paint so it never delays the hero.
 */
export const AmbientCursor: React.FC = () => {
  const { reduced, finePointer, wideScreen } = useMotionPreferences();
  const [ready, setReady] = useState(false);

  const enabled = !reduced && finePointer && wideScreen;

  useEffect(() => {
    if (!enabled) {
      setReady(false);
      return undefined;
    }
    if (!supportsWebGL2()) return undefined;
    return whenIdle(() => setReady(true));
  }, [enabled]);

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <SplashCursor zIndex={30} />
    </Suspense>
  );
};

export default AmbientCursor;
