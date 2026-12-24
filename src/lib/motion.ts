import { useEffect, useRef, useState, type CSSProperties } from 'react';

const REDUCED = '(prefers-reduced-motion: reduce)';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(REDUCED).matches,
  );
  useEffect(() => {
    const m = window.matchMedia(REDUCED);
    const f = () => setReduced(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return reduced;
}

export function useInView<T extends Element>(opts: { threshold?: number; rootMargin?: string } = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -6% 0px' } = opts;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return [ref, inView] as const;
}

/** Runs cb on scroll/resize, throttled to one call per animation frame (and once on mount). */
export function useRafScroll(cb: () => void, deps: unknown[] = []) {
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      cb();
    };
    const onEvent = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    cb();
    window.addEventListener('scroll', onEvent, { passive: true });
    window.addEventListener('resize', onEvent);
    return () => {
      window.removeEventListener('scroll', onEvent);
      window.removeEventListener('resize', onEvent);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export const delayVar = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;
