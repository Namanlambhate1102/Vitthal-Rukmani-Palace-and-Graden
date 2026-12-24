import { useEffect, useRef, useState } from 'react';
import { Users } from 'lucide-react';
import { spaces } from '@/data/venue';
import { Reveal } from '@/components/Reveal';
import { Ornament, Scallop, SectionHeading } from '@/components/ui';
import { useReducedMotion } from '@/lib/motion';
import { gsap, useGsap } from '@/lib/gsap';

const features = (list: string[]) => (
  <ul className="space-y-2 text-left">
    {list.map((f) => (
      <li key={f} className="flex items-start gap-3 text-[15px] text-cream/75">
        <span className="w-1.5 h-1.5 rotate-45 bg-gold mt-2 shrink-0" aria-hidden="true" />
        {f}
      </li>
    ))}
  </ul>
);

/** Phones, tablets and reduced-motion: three arches in a row or stack. */
function SpacesStacked() {
  return (
    <section id="spaces" className="relative py-28 px-5 bg-royal">
      <Scallop color="#F7F3EB" />
      <div className="max-w-7xl mx-auto">
        <SectionHeading light title="Three stunning settings, one unforgettable day"
          sub="Choose the grand hall, the open garden, or the elegant banquet, or combine them for a multi-day celebration." />
        <div className="grid md:grid-cols-3 gap-12 lg:gap-14">
          {spaces.map((s, i) => (
            <article key={s.name}>
              <Reveal variant="arch" delay={i * 0.12}>
                <div className="rounded-t-full border border-gold/60 p-2">
                  <img src={s.image} alt={s.name} loading="lazy"
                    className="w-full h-[380px] object-cover rounded-t-full" />
                </div>
              </Reveal>
              <Reveal delay={0.2 + i * 0.12} className="pt-7 text-center">
                <h3 className="font-serif text-3xl text-cream">{s.name}</h3>
                <p className="text-gold-light text-sm mt-2 inline-flex items-center gap-2">
                  <Users className="w-4 h-4" /> {s.capacity}
                </p>
                <div className="mt-6 max-w-xs mx-auto border-t border-gold/25 pt-6">{features(s.features)}</div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Desktop: GSAP pins the section and scrubs a corridor of arches sideways, with each photo easing into focus. */
function SpacesCorridor({ goTo }: { goTo: (id: string) => void }) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGsap(() => {
    const t = track.current!;
    const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
    const tween = gsap.to(t, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: sec.current, pin: true, scrub: 0.6, start: 'top top', invalidateOnRefresh: true,
        end: () => `+=${dist()}`,
        onUpdate: (s) => { if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`; },
      },
    });
    gsap.utils.toArray<HTMLElement>('.arch-img').forEach((img) =>
      gsap.fromTo(img, { scale: 1.3 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left 95%', end: 'right 15%', scrub: true },
      }));
  }, []);

  return (
    <section id="spaces" ref={sec} className="relative h-screen overflow-hidden bg-royal">
      <Scallop />
      <div ref={track} className="flex items-center h-full w-max gap-24 px-[8vw] pt-24 will-change-transform">
        <div className="w-[34vw] shrink-0">
          <h2 className="font-serif text-5xl xl:text-6xl text-cream leading-[1.08]">
            Three stunning settings, one unforgettable day
          </h2>
          <Ornament light left />
          <p className="mt-6 text-lg text-cream/75 max-w-md">
            Choose the grand hall, the open garden, or the elegant banquet, or combine them for a multi-day celebration.
          </p>
          <p className="mt-10 text-gold-light text-sm flex items-center gap-3">
            <span className="h-px w-12 bg-gold" /> Keep scrolling
          </p>
        </div>
        {spaces.map((s) => (
          <article key={s.name} className="w-[min(32vw,440px)] shrink-0">
            <div className="rounded-t-full border border-gold/60 p-2">
              <div className="overflow-hidden rounded-t-full">
                <img src={s.image} alt={s.name}
                  className="arch-img w-full h-[46vh] min-h-[280px] object-cover" />
              </div>
            </div>
            <div className="pt-6">
              <h3 className="font-serif text-3xl text-cream">{s.name}</h3>
              <p className="text-gold-light text-sm mt-1.5 mb-4 inline-flex items-center gap-2">
                <Users className="w-4 h-4" /> {s.capacity}
              </p>
              <div className="border-t border-gold/25 pt-4">{features(s.features)}</div>
            </div>
          </article>
        ))}
        <div className="w-[28vw] shrink-0">
          <h3 className="font-serif text-4xl text-cream leading-tight">Found the setting that feels like yours?</h3>
          <p className="mt-5 text-cream/75 max-w-sm">See it in person. We'll walk you through every space at a time that suits your family.</p>
          <button onClick={() => goTo('contact')} className="btn-gold mt-8">Book a personal visit</button>
        </div>
      </div>
      <div className="absolute bottom-8 left-[8vw] right-[8vw] h-px bg-gold/25" aria-hidden="true">
        <div ref={bar} className="h-full origin-left bg-gold" style={{ transform: 'scaleX(0)' }} />
      </div>
    </section>
  );
}

export function Spaces({ goTo }: { goTo: (id: string) => void }) {
  const reduced = useReducedMotion();
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const m = window.matchMedia('(min-width: 1024px)');
    const f = () => setWide(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return wide && !reduced ? <SpacesCorridor goTo={goTo} /> : <SpacesStacked />;
}
