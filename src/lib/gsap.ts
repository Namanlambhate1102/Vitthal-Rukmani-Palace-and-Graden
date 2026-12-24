import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs GSAP setup inside a context, so every tween and ScrollTrigger is killed on unmount. Skipped for reduced motion. */
export function useGsap(fn: () => void | (() => void), deps: unknown[] = []) {
  useLayoutEffect(() => {
    if (prefersReduced()) return;
    let cleanup: void | (() => void);
    const ctx = gsap.context(() => { cleanup = fn(); });
    return () => { if (cleanup) cleanup(); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
