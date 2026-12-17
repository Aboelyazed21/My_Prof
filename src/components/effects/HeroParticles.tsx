import React, { Suspense, lazy } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useMotionPreferences } from '../../hooks/useMotionPreferences';

const Particles = lazy(() => import('./Particles'));

/**
 * Slow drifting particles behind the hero (ReactBits Particles).
 *
 * Purely ambient: no hover parallax, no click bursts, so it never competes with
 * the hero copy. The count is capped on phones, the component itself pauses when
 * the tab is hidden or the section scrolls out of view, and it is skipped
 * entirely for reduced-motion users.
 */
export const HeroParticles: React.FC = () => {
  const { isDark } = useTheme();
  const { reduced, smallScreen } = useMotionPreferences();

  if (reduced) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Suspense fallback={null}>
        <Particles
          particleCount={smallScreen ? 80 : 200}
          particleSpread={10}
          speed={0.12}
          particleColors={['#3b82f6', '#6366f1', '#a855f7']}
          particleBaseSize={230}
          sizeRandomness={1}
          alphaParticles
          moveParticlesOnHover={false}
          clickBurst={false}
          disableRotation
          shape="circle"
          glow={0.6}
          twinkle={0.35}
          drift="up"
          driftSpeed={0.5}
          opacity={1}
          lightMode={!isDark}
        />
      </Suspense>
    </div>
  );
};

export default HeroParticles;
