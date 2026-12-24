import { useRef } from 'react';
import { ArrowUpRight, MapPin, Users } from 'lucide-react';
import { celebrationDetails, celebrations, heroImage } from '@/data/venue';
import { gsap, useGsap } from '@/lib/gsap';
import { Mandala } from '@/components/Mandala';
import { Parallax, Reveal, SplitWords } from '@/components/Reveal';
import { Ornament, Scallop } from '@/components/ui';

const big = (u: string, w = 1920) => u.replace(/w=\d+/, `w=${w}`);

/** Opening band of every inner page: big title, ghost Marathi lettering and a slowly turning mandala. */
export function PageHero({ title, sub, ghost }: { title: string; sub: string; ghost: string }) {
  return (
    <section className="relative bg-royal overflow-hidden pt-40 pb-28 px-5 text-center">
      <Parallax speed={0.18} className="pointer-events-none absolute inset-x-0 top-24 select-none">
        <span aria-hidden="true" lang="mr" className="ghost-text-light font-marathi block text-[34vw] sm:text-[22vw] leading-none">{ghost}</span>
      </Parallax>
      <div className="pointer-events-none absolute left-1/2 top-1/2 w-[120vmin] -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.1]">
        <Mandala spin className="w-full h-auto" />
      </div>
      <div className="relative max-w-4xl mx-auto">
        <h1 className="font-serif text-cream text-5xl sm:text-7xl leading-[1.04]"><SplitWords text={title} delay={0.1} /></h1>
        <Ornament light />
        <Reveal variant="fade" delay={0.5}>
          <p className="text-cream/80 text-lg sm:text-xl max-w-2xl mx-auto mt-8">{sub}</p>
        </Reveal>
      </div>
      <div className="zari absolute bottom-0 inset-x-0" aria-hidden="true" />
    </section>
  );
}

/** A statement whose words light up one by one as you scroll through it. */
export function Statement({ text, dark }: { text: string; dark?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGsap(() => {
    gsap.fromTo(ref.current!.querySelectorAll('.st'), { opacity: 0.14 }, {
      opacity: 1, stagger: 0.12, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  }, []);
  return (
    <section className={`px-5 py-32 ${dark ? 'bg-royal' : 'bg-sand'}`}>
      <p ref={ref} className={`max-w-5xl mx-auto font-serif text-4xl sm:text-6xl leading-[1.14] ${dark ? 'text-cream' : 'text-royal'}`}>
        {text.split(' ').map((w, i) => <span key={i}><span className="st">{w}</span>{' '}</span>)}
      </p>
    </section>
  );
}

/** Pinned: a palace arch of photography that opens until it fills the screen. */
export function ArchPortal() {
  const sec = useRef<HTMLElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const lead = useRef<HTMLParagraphElement>(null);
  const txt = useRef<HTMLDivElement>(null);
  useGsap(() => {
    const side = window.innerWidth < 768 ? 12 : 32;
    gsap.timeline({ scrollTrigger: { trigger: sec.current, start: 'top top', end: '+=170%', pin: true, scrub: 0.7 } })
      .fromTo(win.current, { clipPath: `inset(24% ${side}% 8% ${side}% round 50vw 50vw 0vw 0vw)` },
        { clipPath: 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)', ease: 'power2.inOut', duration: 1 }, 0)
      .fromTo(img.current, { scale: 1.4 }, { scale: 1, ease: 'none', duration: 1 }, 0)
      .to(lead.current, { opacity: 0, yPercent: -30, duration: 0.5 }, 0)
      .fromTo(txt.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.4 }, 0.65);
  }, []);
  return (
    <section ref={sec} className="relative h-screen overflow-hidden bg-royal">
      <p ref={lead} aria-hidden="true" className="absolute inset-x-0 top-[15%] text-center font-serif italic text-gold/70 text-3xl sm:text-5xl">
        Step through the arch
      </p>
      <div ref={win} className="absolute inset-0" style={{ clipPath: 'inset(24% 32% 8% 32% round 50vw 50vw 0vw 0vw)' }}>
        <img ref={img} src={big(heroImage)} alt="Palace gardens glowing at night" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/20 to-transparent" />
        <div ref={txt} className="absolute inset-x-0 bottom-[10%] text-center px-6">
          <h2 className="font-serif text-cream text-4xl sm:text-6xl leading-tight">Twelve acres wait on the other side</h2>
          <p className="text-cream/80 text-lg max-w-xl mx-auto mt-4">Lawns, halls and lamplit courtyards, all yours for the day.</p>
        </div>
      </div>
    </section>
  );
}

/** Stacking cards: on laptops each card slides over the last and settles back; on phones and tablets they simply run in order. */
export function CelebrationStack({ goTo }: { goTo: (id: string) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  useGsap(() => {
    if (window.innerWidth < 1024) return;
    const cards = gsap.utils.toArray<HTMLElement>('.cel-card', wrap.current);
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return;
      gsap.to(c, {
        scale: 0.94, transformOrigin: 'center top', ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top 90%', end: 'top 22%', scrub: true },
      });
    });
  }, []);
  return (
    <section className="bg-sand px-5 py-16 lg:py-24">
      <div ref={wrap} className="max-w-6xl mx-auto">
        {celebrations.map((c, i) => {
          const d = celebrationDetails[c.name];
          return (
            <div key={c.name} className="lg:sticky mb-10 lg:mb-14 last:mb-0" style={{ top: `${104 + i * 14}px` }}>
              <article className={`cel-card grid lg:grid-cols-2 overflow-hidden border border-gold/50 shadow-2xl shadow-deep/30 lg:h-[min(72vh,540px)] ${i % 2 ? 'bg-maroon' : 'bg-royal'}`}>
                <div className={`p-7 sm:p-10 flex flex-col justify-center ${i % 2 ? 'lg:order-2' : ''}`}>
                  <h2 className="font-serif text-4xl sm:text-5xl text-cream leading-[1.05]">{c.name}</h2>
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-gold-light text-[15px]">
                    <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" />{c.space}</span>
                    <span className="inline-flex items-center gap-2"><Users className="w-4 h-4" />{d.guests}</span>
                  </p>
                  <p className="text-cream/75 mt-4 max-w-md">{c.text}</p>
                  <ul className="mt-5 space-y-2">
                    {d.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-cream/85 text-[15px]"><span className="w-1.5 h-1.5 rotate-45 bg-gold mt-2 shrink-0" aria-hidden="true" />{pt}</li>
                    ))}
                  </ul>
                  <div><button onClick={() => goTo('contact')} className="btn-gold mt-7">Enquire about {c.name.toLowerCase()}</button></div>
                </div>
                <div className="relative h-64 sm:h-80 lg:h-auto overflow-hidden">
                  <img src={c.image} alt={`${c.name} at ${c.space}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const doors = [
  ['about', 'Our story', 'Three generations of one family, hosting yours.', '33361417'],
  ['spaces', 'The spaces', 'A hall, a lawn and a banquet on twelve acres.', '41068613'],
  ['celebrations', 'Celebrations', 'Weddings, receptions, haldi and more.', '33417234'],
  ['experience', 'The experience', 'Follow a wedding day and walk the venue on video.', '39137529'],
  ['gallery', 'Gallery', 'Moments made at the palace.', '35474670'],
  ['contact', 'Contact', 'Pick a date and we will call within a day.', '33485965'],
];

/** Big editorial links to every page, with a photo that tilts into view on hover. */
export function Doors({ goTo }: { goTo: (id: string) => void }) {
  return (
    <section className="bg-sand px-5 pb-28">
      <ul className="max-w-6xl mx-auto border-t border-gold-dark/40">
        {doors.map(([id, title, text, ph]) => (
          <li key={id} className="border-b border-gold-dark/40">
            <Reveal>
              <button onClick={() => goTo(id)} className="group relative w-full flex items-center justify-between gap-6 py-8 text-left">
                <span className="font-serif text-4xl sm:text-6xl text-royal transition-all duration-500 group-hover:translate-x-4 group-hover:text-gold-dark">{title}</span>
                <span className="hidden md:block text-muted max-w-[16rem] ml-auto">{text}</span>
                <img src={`https://images.pexels.com/photos/${ph}/pexels-photo-${ph}.jpeg?auto=compress&cs=tinysrgb&w=400`} alt="" loading="lazy"
                  className="pointer-events-none hidden lg:block absolute right-28 top-1/2 -translate-y-1/2 w-40 h-28 object-cover opacity-0 scale-90 -rotate-3 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-3" />
                <ArrowUpRight className="w-7 h-7 text-gold-dark shrink-0" />
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Closing call to action shared by the inner pages. */
export function CtaBand({ goTo }: { goTo: (id: string) => void }) {
  return (
    <section className="relative bg-maroon px-5 py-32 text-center overflow-hidden">
      <Scallop />
      <h2 className="font-serif text-cream text-5xl sm:text-7xl leading-[1.05]"><SplitWords text="Let's choose your date" /></h2>
      <Reveal delay={0.3}>
        <p className="text-cream/75 text-lg max-w-lg mx-auto mt-6 mb-10">Tell us what you are planning and our events team will call you within 24 hours.</p>
        <button onClick={() => goTo('contact')} className="btn-gold">Request your date</button>
      </Reveal>
    </section>
  );
}
