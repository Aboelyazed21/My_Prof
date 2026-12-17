import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { supportsWebGL2, useMotionPreferences } from '../../hooks/useMotionPreferences';

const LetterGlitch = lazy(() => import('./LetterGlitch'));

// Latin only on purpose: a per-character glitch field shreds Arabic letter
// joining, so this band never shows Arabic text.
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]<>/*+-_=#$';

/**
 * Decorative glitch band that opens the footer (ReactBits LetterGlitch).
 *
 * It is a texture, not copy: it sits on the footer's own dark surface, only
 * starts once the footer is close to the viewport, and stays off for
 * reduced-motion users and devices without WebGL2.
 */
export const FooterGlitch: React.FC = () => {
  const { reduced } = useMotionPreferences();
  const holderRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;
    setSupported(supportsWebGL2());
  }, [reduced]);

  useEffect(() => {
    const el = holderRef.current;
    if (!el || reduced || !supported) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, supported]);

  return (
    <div
      ref={holderRef}
      className="relative h-20 w-full overflow-hidden bg-gray-900 sm:h-24 dark:bg-black"
      aria-hidden="true"
    >
      {visible && (
        <Suspense fallback={null}>
          <LetterGlitch
            glitchColors={['#3b82f6', '#6366f1', '#a855f7', '#60a5fa']}
            baseColor="#374151"
            characters={GLYPHS}
            fontSize={12}
            spacing={0.5}
            density={1}
            baseOpacity={0.24}
            glitchAmount={0.62}
            speed={1}
            smooth
            interactive={false}
            clickEffect="none"
            flow={0.4}
            edgeFade={0.3}
            intro
            lightMode={false}
            backgroundColor="#111827"
            className="h-full w-full"
          />
        </Suspense>
      )}
      {/* fades the band into the footer body so it reads as one surface */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-gray-900 dark:to-black" />
    </div>
  );
};

export default FooterGlitch;
