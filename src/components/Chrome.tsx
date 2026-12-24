import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGsap } from '@/lib/gsap';
import { useRafScroll } from '@/lib/motion';

/** Gold thread across the top of the page, scrubbed by ScrollTrigger. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useGsap(() => {
    gsap.fromTo(bar.current, { scaleX: 0 }, {
      scaleX: 1, ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
  }, []);
  return (
    <div ref={bar} aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] z-[70] origin-left bg-gradient-to-r from-gold-dark via-gold to-gold-light" />
  );
}

/** Floating "Book your date" button, shown once the first screen is past. */
export function FloatingCta({ goTo }: { goTo: (id: string) => void }) {
  const [show, setShow] = useState(false);
  useRafScroll(() => {
    const past = window.scrollY > window.innerHeight * 0.85;
    const c = document.getElementById('contact');
    let atContact = false;
    if (c) {
      const r = c.getBoundingClientRect();
      atContact = r.top < window.innerHeight * 0.6 && r.bottom > 0;
    }
    setShow(past && !atContact);
  });
  return (
    <div className={`fixed bottom-5 right-5 z-40 transition-all duration-500 ${
      show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
    }`}>
      <button onClick={() => goTo('contact')} tabIndex={show ? 0 : -1}
        className="btn-gold shadow-xl shadow-deep/40 !py-3">
        Book your date
      </button>
    </div>
  );
}

const ribbon = ['Weddings', 'Receptions', 'Engagements', 'Haldi & Mehndi', 'Sangeet', 'Birthdays', 'Anniversaries', 'Corporate events'];

/** A ribbon that drifts on its own, then speeds up, reverses and leans with your scroll. */
export function Marquee() {
  const track = useRef<HTMLDivElement>(null);
  useGsap(() => {
    const el = track.current!;
    let x = 0;
    let dir = -1;
    const lean = gsap.quickTo(el, 'skewX', { duration: 0.5, ease: 'power3' });
    const st = ScrollTrigger.create({ onUpdate: (s) => { dir = s.direction === 1 ? -1 : 1; } });
    const tick = (_t: number, dt: number) => {
      const v = st.getVelocity();
      const half = el.scrollWidth / 2;
      x += dir * (0.7 + Math.abs(v) / 160) * (dt / 16.7);
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      gsap.set(el, { x });
      lean(gsap.utils.clamp(-10, 10, v / -260));
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  const row = (hidden: boolean) => (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {ribbon.map((t) => (
        <div key={t} className="flex items-center">
          <span className="font-serif italic text-4xl sm:text-5xl text-royal px-8 whitespace-nowrap">{t}</span>
          <span className="w-2 h-2 rotate-45 bg-gold shrink-0" />
        </div>
      ))}
    </div>
  );
  return (
    <div className="bg-sand border-y border-gold/40 py-6 overflow-hidden" role="region" aria-label="Celebrations we host">
      <div ref={track} className="flex w-max will-change-transform">{row(false)}{row(true)}</div>
    </div>
  );
}
