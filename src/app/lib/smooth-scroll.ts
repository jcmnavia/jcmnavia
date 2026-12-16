import {animate, type AnimationPlaybackControls} from 'framer-motion';

let current: AnimationPlaybackControls | null = null;

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function stop() {
  current?.stop();
  current = null;
}

/**
 * Scroll the page to `top`, driving every frame ourselves.
 *
 * The browser's own smooth scrolling is cancelled when the page re-lays
 * out mid-flight, which the pinned loop scene does each time its stage
 * changes, so a long jump would stop partway. `resolveTop` is read again
 * at the end so the landing is exact even if the layout shifted.
 */
export function smoothScrollTo(resolveTop: () => number) {
  stop();
  const land = () => window.scrollTo({top: resolveTop(), behavior: 'instant'});

  if (prefersReducedMotion()) {
    land();
    return;
  }

  const from = window.scrollY;
  const to = resolveTop();
  const distance = Math.abs(to - from);
  const duration = Math.min(1.5, Math.max(0.6, distance / 4500));

  // Let the visitor take over at any point.
  const interrupt = () => stop();
  const events = ['wheel', 'touchstart', 'keydown'] as const;
  events.forEach((e) =>
    window.addEventListener(e, interrupt, {passive: true, once: true}),
  );

  current = animate(from, to, {
    duration,
    ease: [0.65, 0, 0.35, 1],
    onUpdate: (y) => window.scrollTo({top: y, behavior: 'instant'}),
    onComplete: () => {
      current = null;
      land();
      events.forEach((e) => window.removeEventListener(e, interrupt));
    },
  });
}
