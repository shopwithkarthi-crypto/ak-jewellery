/**
 * JavaScript mirror of the design tokens in src/styles/index.css.
 * Used where values are needed at runtime (GSAP colour tweens, meta theme colour).
 */
export const COLORS = {
  burgundy: '#6D0E1C',
  burgundyDeep: '#4B0913',
  burgundyInk: '#23050A',
  maroon: '#3A0509',
  champagne: '#D9A93B',
  champagneSoft: '#F4E4B4',
  antique: '#B07D1F',
  goldInk: '#7A5510',
  gold: '#D6A63A',
  goldLight: '#F6DC8A',
  goldDeep: '#9C6F1A',
  silver: '#C5CAD1',
  silverLight: '#ECEEF1',
  silverDeep: '#6E747D',
  ivory: '#FBFAF7',
  sand: '#F6EFDF',
  mist: '#EFF0F2',
  surface: '#FFFFFF',
  charcoal: '#1F1A1C',
  muted: '#6C6763',
  line: '#E3E0DA',
};

export const EASE = {
  luxe: [0.22, 1, 0.36, 1],
  soft: [0.45, 0, 0.2, 1],
  gsapLuxe: 'expo.out',
  gsapSoft: 'power2.inOut',
};

export const DURATION = {
  fast: 0.25,
  base: 0.5,
  slow: 0.9,
  cinematic: 1.6,
};

/** Media queries shared by gsap.matchMedia and hooks. */
export const MQ = {
  desktopMotion: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobileMotion: '(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)',
  anyMotion: '(prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 1024px)',
};
