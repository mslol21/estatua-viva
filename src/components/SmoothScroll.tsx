'use client';

import { useEffect, type ReactNode } from 'react';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const canUseDesktopSmoothScroll = window.matchMedia(
      '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    ).matches;

    if (!canUseDesktopSmoothScroll) return;

    let destroyed = false;
    let cleanupFn: (() => void) | undefined;

    const timer = window.setTimeout(async () => {
      if (destroyed) return;
      try {
        const { default: Lenis } = await import('lenis');
        if (destroyed) return;
        const lenis = new Lenis({
          autoRaf: true,
          duration: 0.9,
          anchors: { offset: -110 },
          smoothWheel: true,
          wheelMultiplier: 0.9,
          touchMultiplier: 1.5,
        });
        cleanupFn = () => lenis.destroy();
      } catch {
        /* fallback para scroll nativo */
      }
    }, 1200);

    return () => {
      destroyed = true;
      window.clearTimeout(timer);
      cleanupFn?.();
    };
  }, []);

  return <>{children}</>;
}
