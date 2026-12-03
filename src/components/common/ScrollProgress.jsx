import { m, useScroll, useSpring } from 'motion/react';

/** A hairline of champagne gold that fills as the story is read. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[2px] origin-left bg-champagne"
      style={{ scaleX }}
    />
  );
}
