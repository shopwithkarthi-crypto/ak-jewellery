import { useEffect } from 'react';
import { getLenis } from '@/lib/lenis';

let activeLocks = 0;

/** Locks page scroll while an overlay is open. Supports nested overlays. */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    activeLocks += 1;
    if (activeLocks === 1) {
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = 'hidden';
      if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
      getLenis()?.stop();
    }
    return () => {
      activeLocks -= 1;
      if (activeLocks === 0) {
        document.documentElement.style.overflow = '';
        document.body.style.paddingRight = '';
        getLenis()?.start();
      }
    };
  }, [active]);
}
