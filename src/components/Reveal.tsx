import { Fragment, useRef, type ReactNode } from 'react';
import { gsap, useGsap } from '@/lib/gsap';

type Variant = 'up' | 'fade' | 'left' | 'right' | 'unveil' | 'arch';

const FROM: Record<Variant, gsap.TweenVars> = {
  up: { y: 40, opacity: 0 },
  fade: { opacity: 0 },
  left: { x: -60, opacity: 0 },
  right: { x: 60, opacity: 0 },
  unveil: { clipPath: 'inset(0% -10% 100% -10%)' },
  arch: { clipPath: 'inset(100% -10% 0% -10%)' },
};
const OPEN = 'inset(-10% -10% -10% -10%)';

/** ScrollTrigger entrance. `unveil` wipes in from the top, `arch` rises from the bottom. */
export function Reveal({ children, variant = 'up', delay = 0, className = '' }: {
  children: ReactNode; variant?: Variant; delay?: number; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(() => {
    const clip = variant === 'unveil' || variant === 'arch';
    gsap.fromTo(ref.current, FROM[variant], {
      ...(clip ? { clipPath: OPEN } : { x: 0, y: 0, opacity: 1 }),
      duration: clip ? 1.4 : 1, delay, ease: clip ? 'power3.inOut' : 'power3.out',
      clearProps: clip ? 'clipPath' : 'transform,opacity',
      scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
    });
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}

/** Headline whose words slide up out of a mask. Pass `when` to trigger it manually instead of on scroll. */
export function SplitWords({ text, className = '', delay = 0, when }: {
  text: string; className?: string; delay?: number; when?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useGsap(() => {
    const words = ref.current!.querySelectorAll('.sw');
    gsap.set(words, { yPercent: 115 });
    if (when === false) return;
    gsap.to(words, {
      yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.08, delay,
      ...(when === undefined ? { scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true } } : {}),
    });
  }, [when]);
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((w, i, a) => (
          <Fragment key={i}>
            <span className="sw-mask"><span className="sw">{w}</span></span>
            {i < a.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

/** Scrubs its content against scroll at a different pace from the page. Negative speed moves the other way. */
export function Parallax({ children, speed = 0.1, className = '' }: {
  children: ReactNode; speed?: number; className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useGsap(() => {
    gsap.fromTo(inner.current, { y: -speed * 600 }, {
      y: speed * 600, ease: 'none',
      scrollTrigger: { trigger: outer.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }, [speed]);
  return (
    <div ref={outer} className={className}>
      <div ref={inner} className="will-change-transform">{children}</div>
    </div>
  );
}
