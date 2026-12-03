import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { onLenisChange } from './lenis';

/**
 * Single registration point for GSAP plugins.
 * Ownership rule: GSAP drives scroll-linked storytelling (chapters on the homepage);
 * Motion (framer) drives component interactions (menus, modals, toasts, cards).
 * The two never animate the same element.
 */
gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.defaults({ ease: 'power3.out', duration: 1 });

// Keep ScrollTrigger in step with Lenis smooth scrolling whenever Lenis is running.
let detach = null;
onLenisChange((lenis) => {
  detach?.();
  detach = null;
  if (!lenis) return;
  lenis.on('scroll', ScrollTrigger.update);
  detach = () => lenis.off?.('scroll', ScrollTrigger.update);
});

// Web fonts change text heights; recalculate trigger positions once they load.
document.fonts?.ready.then(() => ScrollTrigger.refresh());

// Late changes to the page height (lazy images, a language switch, content loading
// after a route change) leave pin spacers measured for the old layout. Re-measure
// once the height settles. A refresh that changes nothing does not fire again.
if (typeof ResizeObserver !== 'undefined') {
  let timer = 0;
  let lastHeight = 0;
  new ResizeObserver(() => {
    const height = document.body.scrollHeight;
    if (Math.abs(height - lastHeight) < 2) return;
    lastHeight = height;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!ScrollTrigger.isRefreshing && ScrollTrigger.getAll().length) ScrollTrigger.refresh();
      lastHeight = document.body.scrollHeight;
    }, 300);
  }).observe(document.body);
}

export { gsap, ScrollTrigger, useGSAP };
