import { useEffect } from 'react';
import Lenis from 'lenis';
import { setLenis } from '@/lib/lenis';

/**
 * Lenis smooth scrolling for wheel input. GSAP is not imported here, so pages
 * without scroll storytelling never download it; lib/gsap.js connects
 * ScrollTrigger to Lenis when the homepage loads.
 * Native scrolling is untouched for touch, keyboard and reduced-motion users:
 * Lenis is never started when the user prefers reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;

    const start = () => {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1, autoRaf: true });
      setLenis(lenis);
    };

    const stop = () => {
      lenis?.destroy();
      lenis = null;
      setLenis(null);
    };

    if (!reduced.matches) start();
    const onChange = (e) => (e.matches ? stop() : start());
    reduced.addEventListener('change', onChange);

    return () => {
      reduced.removeEventListener('change', onChange);
      stop();
    };
  }, []);

  return null;
}
