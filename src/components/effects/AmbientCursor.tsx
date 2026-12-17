import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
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
  const { isDark } = useTheme();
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
      <SplashCursor
        // Brand hues only: blue -> indigo -> violet, no rainbow.
        colors={['#3b82f6', '#6366f1', '#a855f7']}
        rainbow={false}
        intensity={0.5}
        size={0.85}
        force={1}
        swirl={3}
        trail={0.9}
        momentum={1}
        shading={1}
        glow={0.15}
        quality="medium"
        clickSplash={false}
        intro
        theme={isDark ? 'dark' : 'light'}
        zIndex={30}
      />
    </Suspense>
  );
};

export default AmbientCursor;
