/** Holds the active Lenis instance so overlays can pause smooth scrolling. */
let instance = null;
const listeners = new Set();

export const setLenis = (lenis) => {
  instance = lenis;
  listeners.forEach((fn) => fn(lenis));
};

/** Calls `fn` with the current Lenis instance now and whenever it changes. */
export function onLenisChange(fn) {
  listeners.add(fn);
  fn(instance);
  return () => listeners.delete(fn);
}

export const getLenis = () => instance;

/** Scroll to a position or element, through Lenis when active. */
export function scrollToTarget(target, { immediate = false, offset = 0 } = {}) {
  if (instance) {
    instance.scrollTo(target, { immediate, offset, force: true });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target + offset, behavior: immediate ? 'instant' : 'smooth' });
  } else if (target instanceof Element) {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' });
  }
}
