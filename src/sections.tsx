import { useCallback, useEffect, useRef, useState } from 'react';
import {
  X, Phone, Mail, MapPin, Clock, Star, Car, BedDouble, UtensilsCrossed,
  Sparkles, Zap, ShieldCheck, ChevronDown, ChevronLeft, ChevronRight, Send,
  LoaderCircle, CircleCheck, Play,
} from 'lucide-react';
import {
  venue, heroImage, stats, amenities, galleryImages,
  testimonials, faqs, eventTypes, videoTours, galleryCategories,
} from '@/data/venue';
import { SocialLinks } from '@/components/Social';
import { supabase } from '@/lib/supabase';
import { delayVar, useInView, useReducedMotion } from '@/lib/motion';
import { ScrollTrigger, useGsap } from '@/lib/gsap';
import { Logo } from '@/components/Emblem';
import { Mandala } from '@/components/Mandala';
import { Petals } from '@/components/Petals';
import { Parallax, Reveal, SplitWords } from '@/components/Reveal';
import { Ornament, Scallop, SectionHeading } from '@/components/ui';

const amenityIcons: Record<string, typeof Car> = {
  car: Car, bed: BedDouble, utensils: UtensilsCrossed,
  sparkles: Sparkles, zap: Zap, shield: ShieldCheck,
};

export const navLinks = [
  ['Home', 'home'], ['Our story', 'about'], ['Spaces', 'spaces'], ['Celebrations', 'celebrations'],
  ['Experience', 'experience'], ['Gallery', 'gallery'], ['Contact', 'contact'],
] as const;

/* ---------- Hero ---------- */

export function Hero({ goTo, ready }: { goTo: (id: string) => void; ready: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useGsap(() => {
    ScrollTrigger.create({
      trigger: ref.current, start: 'top top', end: 'bottom top',
      onUpdate: (st) => ref.current?.style.setProperty('--sy', String(Math.min(st.scroll(), 1400))),
    });
  }, []);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section id="home" ref={ref} onPointerMove={onMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-royal">
      <div className="absolute inset-0 will-change-transform"
        style={{ transform: 'translate3d(0, calc(var(--sy, 0) * 0.28px), 0) scale(1.12)' }}>
        <img src={heroImage} alt="Vitthal Rukmani Palace illuminated at night"
          className="hero-img w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-royal/85 via-royal/55 to-royal/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(41,35,31,0.45)_100%)]" />
      <div className="absolute inset-0 pointer-events-none hidden md:block"
        style={{ background: 'radial-gradient(520px circle at var(--mx, 50%) var(--my, 40%), rgba(212,175,55,0.14), transparent 65%)' }} />

      {/* Mandala turns as you scroll, and slowly on its own */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 w-[135vmin] text-gold opacity-[0.17]"
        style={{ transform: 'translate(-50%, -50%) rotate(calc(var(--sy, 0) * 0.06deg))' }}>
        <Mandala spin className="w-full h-auto" />
      </div>

      <Petals count={34} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Invitation-card frame */}
      <div className="pointer-events-none absolute left-3 right-3 sm:left-6 sm:right-6 top-[84px] xl:top-[96px] bottom-8 sm:bottom-12 border border-gold/45" />
      <div className="pointer-events-none absolute left-5 right-5 sm:left-8 sm:right-8 top-[92px] xl:top-[104px] bottom-11 sm:bottom-[60px] border border-gold/20" />

      <div className="relative z-10 text-center px-8 max-w-5xl mx-auto pt-28 pb-28"
        style={{
          opacity: 'max(0, calc(1 - var(--sy, 0) / 620))',
          transform: 'translate3d(0, calc(var(--sy, 0) * -0.1px), 0)',
        }}>
        <p lang="mr" className="hero-in font-marathi text-gold-light text-lg sm:text-xl mb-5 lg:mb-8" style={delayVar(0.1)}>
          ॥ श्री गणेशाय नमः ॥
        </p>
        <h1 className="font-serif text-cream text-5xl sm:text-7xl lg:text-[4.75rem] xl:text-[5.5rem] leading-[1.02] mb-6 lg:mb-8">
          <span className="block"><SplitWords text="Vitthal Rukmani" when={ready} delay={0.2} /></span>
          <span className="block text-gold"><SplitWords text="Palace & Garden" when={ready} delay={0.55} /></span>
        </h1>
        <div className="hero-in flex justify-center" style={delayVar(0.9)}>
          <Ornament light />
        </div>
        <p className="hero-in text-cream/85 text-lg sm:text-xl max-w-2xl mx-auto mt-6 lg:mt-8 mb-8 lg:mb-10" style={delayVar(1.1)}>
          Twelve acres of royal elegance in Solapur: grand halls, glowing gardens and heartfelt
          hospitality for the celebrations your family will remember forever.
        </p>
        <div className="hero-in flex justify-center" style={delayVar(1.3)}>
          <button onClick={() => goTo('spaces')} className="btn-gold">Explore the venue</button>
        </div>
      </div>

      <div className="hero-in absolute bottom-14 sm:bottom-[72px] inset-x-0 hidden sm:flex flex-col items-center gap-2 text-cream/70 text-sm" style={delayVar(1.8)}>
        <span>Scroll</span>
        <span className="scroll-cue block relative w-px h-10 bg-gold/30 overflow-hidden" />
      </div>

      <div className="zari absolute bottom-0 inset-x-0" aria-hidden="true" />
    </section>
  );
}

/* ---------- Stats ---------- */

function Counter({ value }: { value: string }) {
  const m = value.match(/^([\d,]+)(.*)$/);
  const target = m ? parseInt(m[1].replace(/,/g, ''), 10) : 0;
  const suffix = m ? m[2] : '';
  const [ref, inView] = useInView<HTMLParagraphElement>({ threshold: 0.5 });
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !m) return;
    if (reduced) {
      setN(target);
      return;
    }
    const start = performance.now();
    const dur = 1900;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - k, 4))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, reduced]);

  return (
    <p ref={ref} aria-label={value} className="font-serif text-5xl sm:text-6xl text-gold leading-none tabular-nums">
      {m ? `${n.toLocaleString('en-IN')}${suffix}` : value}
    </p>
  );
}

export function StatsBar() {
  return (
    <section className="bg-royal py-14 border-b border-gold/25">
      <div className="max-w-6xl mx-auto px-5 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
        {stats.map((s, i) => (
          <div key={s.label}
            className={`text-center px-4 ${i % 2 === 1 ? 'border-l border-gold/25' : ''} ${i > 0 ? 'lg:border-l lg:border-gold/25' : ''}`}>
            <Counter value={s.value} />
            <p className="text-cream/70 text-sm mt-3">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- About ---------- */

export function About() {
  return (
    <section id="about" className="py-28 px-5">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div className="relative pb-10 pr-4">
          <Reveal variant="unveil">
            <div className="relative">
              <div className="absolute inset-0 translate-x-4 translate-y-4 border border-gold" aria-hidden="true" />
              <img src="https://images.pexels.com/photos/33361417/pexels-photo-33361417.jpeg?auto=compress&cs=tinysrgb&w=940"
                alt="Palace courtyard from above"
                className="relative w-full h-[460px] object-cover rounded-sm" />
            </div>
          </Reveal>
          <Parallax speed={0.09} className="hidden sm:block absolute bottom-0 -left-8">
            <img src="https://images.pexels.com/photos/33485966/pexels-photo-33485966.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Garden decor detail" loading="lazy"
              className="w-52 h-40 object-cover rounded-sm border-[6px] border-cream shadow-xl" />
          </Parallax>
          <Parallax speed={-0.06} className="absolute top-6 right-0">
            <div className="bg-royal text-center px-6 py-5 border border-gold">
              <p className="font-serif text-4xl text-gold leading-none">25+</p>
              <p className="text-cream/80 text-sm mt-2">Years of trust</p>
            </div>
          </Parallax>
        </div>
        <div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] text-royal leading-[1.1] mb-6">
            <SplitWords text="A palace built for blessings, a garden grown for joy" />
          </h2>
          <Reveal variant="fade" delay={0.2}><div className="h-px w-20 bg-gold mb-8" aria-hidden="true" /></Reveal>
          <Reveal delay={0.25}>
            <p className="text-muted mb-5 max-w-xl">
              Named after Lord Vitthal and Goddess Rukmani, our venue began as a family
              orchard and grew into one of Maharashtra's most loved celebration
              destinations. Today, three generations of our family host yours, with the
              same care, warmth and attention to detail we would want for our own.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <p className="text-muted mb-10 max-w-xl">
              From the first haldi ceremony on the lawn to the final vidaai under the
              palace lights, every ritual has a place here, and every guest is treated
              like family.
            </p>
          </Reveal>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 max-w-xl">
            {['Family-owned & operated', 'Single-event exclusivity', 'In-house catering & decor', 'Dedicated wedding coordinator'].map((point, i) => (
              <li key={point}>
                <Reveal delay={0.4 + i * 0.08} className="flex items-center gap-3 text-ink">
                  <span className="w-2 h-2 rotate-45 bg-gold shrink-0" aria-hidden="true" />
                  {point}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Video tours ---------- */

export function VideoTours({ goTo }: { goTo: (id: string) => void }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="tours" className="py-28 px-5 bg-sand">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Walk the venue before you visit"
          sub="A quick look inside our two most-loved spaces. Visit in person for the full experience, because photos and video only tell half the story."
        />
        <div className="grid md:grid-cols-2 gap-12">
          {videoTours.map((t, i) => {
            const isActive = active === t.id;
            return (
              <Reveal key={t.id} delay={i * 0.15}>
                <article>
                  <div className="border border-gold p-2 bg-cream">
                    <div className="relative aspect-video bg-deep">
                      {isActive ? (
                        <video
                          src={t.videoSrc}
                          poster={t.poster}
                          controls
                          autoPlay
                          muted
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActive(t.id)}
                          aria-label={`Play ${t.title} video tour`}
                          className="group absolute inset-0 w-full h-full overflow-hidden"
                        >
                          <img src={t.poster} alt={`${t.title} walkthrough preview`} loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                          <span className="absolute inset-0 bg-deep/40 group-hover:bg-deep/25 transition-colors duration-300 flex items-center justify-center">
                            <span className="flex items-center justify-center w-[72px] h-[72px] rounded-full bg-gold border-4 border-cream/30 group-hover:bg-gold-light group-hover:scale-110 transition-all duration-300">
                              <Play className="w-7 h-7 text-deep fill-deep ml-1" />
                            </span>
                          </span>
                          <span className="absolute bottom-3 right-3 bg-deep/85 text-cream text-sm px-2.5 py-0.5 rounded-sm">
                            {t.duration}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="pt-7">
                    <h3 className="font-serif text-3xl text-royal mb-3">{t.title}</h3>
                    <p className="text-muted max-w-lg">{t.desc}</p>
                    <button onClick={() => goTo('contact')}
                      className="mt-5 text-gold-dark font-medium underline underline-offset-[6px] decoration-gold hover:text-royal transition-colors">
                      Book a live visit
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Amenities ---------- */

export function Amenities() {
  return (
    <section className="relative py-28 px-5 bg-maroon overflow-hidden">
      <Scallop color="#F7F3EB" />
      <div className="pointer-events-none absolute -right-[18vw] top-1/2 -translate-y-1/2 w-[60vw] max-w-[820px] text-gold opacity-[0.1]">
        <Mandala spin className="w-full h-auto" />
      </div>
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading light title="Everything your celebration needs"
          sub="Every detail is handled on site, so you can stay fully present with your family and guests." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/30 border border-gold/30">
          {amenities.map((a, i) => {
            const Icon = amenityIcons[a.icon];
            return (
              <Reveal key={a.title} delay={(i % 3) * 0.1} className="bg-maroon">
                <div className="group p-9 text-center h-full">
                  <div className="w-14 h-14 rounded-full border border-gold/60 flex items-center justify-center mx-auto mb-5 transition-colors duration-300 group-hover:bg-gold">
                    <Icon className="w-6 h-6 text-gold-light transition-colors duration-300 group-hover:text-deep" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-2xl text-cream mb-2">{a.title}</h3>
                  <p className="text-cream/70 text-[15px]">{a.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Gallery ---------- */

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [cat, setCat] = useState('All');
  const shown = cat === 'All' ? galleryImages : galleryImages.filter((g) => g.cat === cat);
  const total = shown.length;

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((i) => (i === null ? i : (i + 1) % total));
      if (e.key === 'ArrowLeft') setLightbox((i) => (i === null ? i : (i - 1 + total) % total));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, total]);

  return (
    <section id="gallery" className="relative py-28 px-5">
      <Scallop color="#80011F" />
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Moments made at the palace"
          sub="A glimpse of weddings, receptions and celebrations hosted on our grounds." />
        <div className="flex flex-wrap justify-center gap-3 -mt-6 mb-12" role="tablist" aria-label="Filter photos">
          {galleryCategories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => { setCat(c); setLightbox(null); }}
              className={`px-6 py-2 rounded-sm border text-[15px] transition-colors ${cat === c ? 'bg-royal text-cream border-royal' : 'border-gold-dark/50 text-royal hover:bg-royal/10'}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-flow-dense grid-cols-2 lg:grid-cols-4 gap-3">
          {shown.map((img, i) => (
            <Reveal key={img.src} variant="unveil" delay={(i % 4) * 0.1}
              className={i === 0 || i === 5 ? 'row-span-2 min-h-[320px]' : 'h-56'}>
              <button onClick={() => setLightbox(i)}
                aria-label={`Enlarge photo: ${img.alt}`}
                className="group relative block w-full h-full overflow-hidden rounded-sm">
                <img src={img.src} alt={img.alt} loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-cream text-sm p-4">{img.alt}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {lightbox !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer"
          className="fixed inset-0 z-[90] bg-deep/95 backdrop-blur flex items-center justify-center p-5"
          onClick={() => setLightbox(null)}>
          <button className="absolute top-5 right-5 text-cream/80 hover:text-gold-light p-2"
            aria-label="Close" onClick={() => setLightbox(null)}>
            <X className="w-8 h-8" />
          </button>
          <button className="absolute left-3 sm:left-8 text-cream/80 hover:text-gold-light p-2"
            aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + total) % total); }}>
            <ChevronLeft className="w-9 h-9" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-5xl">
            <img src={shown[lightbox].src.replace('w=940', 'w=1600')}
              alt={shown[lightbox].alt}
              className="max-h-[80vh] max-w-full border border-gold/60 p-1.5 bg-deep" />
            <figcaption className="text-cream/70 text-sm text-center mt-4">
              {shown[lightbox].alt}
            </figcaption>
          </figure>
          <button className="absolute right-3 sm:right-8 text-cream/80 hover:text-gold-light p-2"
            aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % total); }}>
            <ChevronRight className="w-9 h-9" />
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------- Testimonials ---------- */

export function Testimonials() {
  return (
    <section className="relative py-28 px-5 overflow-hidden">
      <Scallop color="#80011F" />
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Families who celebrated with us" />
        <div className="grid md:grid-cols-3 md:divide-x divide-gold/40 gap-y-14">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.15} className="md:px-10 md:first:pl-0 md:last:pr-0">
              <figure className="flex flex-col h-full">
                <span className="font-serif text-7xl leading-none text-gold h-9" aria-hidden="true">“</span>
                <blockquote className="font-serif italic text-2xl leading-snug text-royal flex-1">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8">
                  <div className="flex gap-1 mb-3" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="w-4 h-4 fill-gold text-gold" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="font-medium text-ink">{t.name}</p>
                  <p className="text-sm text-muted mt-0.5">{t.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faqs" className="py-28 px-5 bg-sand">
      <div className="max-w-3xl mx-auto">
        <SectionHeading title="Frequently asked questions" />
        <div className="border-t border-gold-dark/40">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.07} className="border-b border-gold-dark/40">
              <button onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="w-full flex items-center justify-between gap-6 py-6 text-left">
                <span className="font-serif text-2xl text-royal leading-snug">{f.q}</span>
                <ChevronDown className={`w-5 h-5 text-gold-dark shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="pb-7 pr-10 text-muted">{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Booking ---------- */

interface FormState { name: string; phone: string; email: string; event_type: string; event_date: string; guest_count: string; message: string; }

const emptyForm: FormState = { name: '', phone: '', email: '', event_type: 'Wedding', event_date: '', guest_count: '', message: '' };

const labelCls = 'block text-sm font-medium text-royal mb-1.5';
const inputCls =
  'w-full rounded-sm border border-[#D4AF37] bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark transition';

export function BookingSection() {
  const [form, setForm] = useState<FormState>(() => {
    try { return { ...emptyForm, ...JSON.parse(sessionStorage.getItem('vr-enquiry') || '{}') }; } catch { return emptyForm; }
  });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please share your name and phone number so we can reach you.');
      return;
    }
    setSending(true);
    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || null,
      event_type: form.event_type,
      event_date: form.event_date || null,
      guest_count: form.guest_count ? Number(form.guest_count) : null,
      message: form.message.trim() || null,
    };
    if (!supabase) {
      setError('Online enquiries are not switched on yet. Please call us directly.');
      setSending(false);
      return;
    }
    const { error: dbError } = await supabase.from('booking_inquiries').insert(payload);
    if (dbError) {
      setError('Something went wrong while sending your inquiry. Please call us directly instead.');
      setSending(false);
      return;
    }
    setSending(false);
    setDone(true);
    setForm(emptyForm);
  };

  const contacts = [
    { Icon: Phone, label: 'Call us', node: <a href={`tel:${venue.phone.replace(/\s/g, '')}`} className="text-cream hover:text-gold-light transition-colors">{venue.phone}</a> },
    { Icon: Mail, label: 'Email', node: <a href={`mailto:${venue.email}`} className="text-cream hover:text-gold-light transition-colors break-all">{venue.email}</a> },
    { Icon: MapPin, label: 'Visit us', node: <span className="text-cream">{venue.address}</span> },
    { Icon: Clock, label: 'Office hours', node: <span className="text-cream">{venue.hours}</span> },
  ];

  return (
    <section id="contact" className="relative py-28 px-5 bg-royal overflow-hidden">
      <Scallop color="#F7F3EB" />
      <div className="pointer-events-none absolute -left-[22vw] -bottom-[14vw] w-[60vw] max-w-[860px] text-gold opacity-[0.09]">
        <Mandala spin className="w-full h-auto" />
      </div>
      {done && <Petals burst count={110} className="fixed inset-0 w-full h-full pointer-events-none z-[80]" />}
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-5 gap-16 items-start">
        <div className="lg:col-span-2">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] text-cream leading-[1.1] mb-6">
            <SplitWords text="Let's plan your celebration together" />
          </h2>
          <Reveal variant="fade" delay={0.2}><div className="h-px w-20 bg-gold mb-8" aria-hidden="true" /></Reveal>
          <Reveal delay={0.25}>
            <p className="text-cream/75 mb-12 max-w-md">
              Share a few details and our events team will call you within 24 hours to
              check availability and arrange your personal venue visit.
            </p>
          </Reveal>
          <ul className="space-y-7">
            {contacts.map(({ Icon, label, node }, i) => (
              <li key={label}>
                <Reveal delay={0.3 + i * 0.08} className="flex items-start gap-5">
                  <span className="w-12 h-12 rounded-full border border-gold/60 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-gold-light" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-gold-light text-sm mb-0.5">{label}</span>
                    {node}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal variant="up" delay={0.15} className="lg:col-span-3">
          <div className="bg-cream p-2 rounded-sm shadow-2xl shadow-deep/50">
            <div className="border border-gold p-7 sm:p-10">
              {done ? (
                <div className="text-center py-8">
                  <CircleCheck className="w-14 h-14 text-gold-dark mx-auto mb-5" strokeWidth={1.25} />
                  <h3 className="font-serif text-4xl text-royal mb-3">Thank you, {form.name.split(' ')[0] || 'friend'}</h3>
                  <p className="text-muted mb-8 max-w-md mx-auto">
                    Your inquiry has reached our events team. We'll call you within 24 hours
                    to confirm availability and arrange your visit.
                  </p>
                  <button onClick={() => setDone(false)} className="btn-outline-royal">
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <h3 className="font-serif text-3xl text-royal mb-7">Request your date</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Full name *" required value={form.name} onChange={set('name')} placeholder="Your name" />
                    <Field label="Phone number *" required type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 ..." />
                    <Field label="Email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
                    <div>
                      <label className={labelCls} htmlFor="event_type">Event type *</label>
                      <select id="event_type" value={form.event_type} onChange={set('event_type')} className={inputCls}>
                        {eventTypes.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <Field label="Preferred date" type="date" value={form.event_date} onChange={set('event_date')} />
                    <Field label="Approx. guests" type="number" min={1} value={form.guest_count} onChange={set('guest_count')} placeholder="e.g. 500" />
                    <div className="sm:col-span-2">
                      <label className={labelCls} htmlFor="message">Your message</label>
                      <textarea id="message" rows={4} value={form.message} onChange={set('message')}
                        placeholder="Tell us about your celebration: rituals, catering preference, decor ideas..."
                        className={`${inputCls} resize-none`} />
                    </div>
                  </div>
                  {error && (
                    <p role="alert" className="mt-5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm px-4 py-3">{error}</p>
                  )}
                  <button type="submit" disabled={sending}
                    className="btn-royal mt-7 w-full !py-4 disabled:opacity-60 disabled:cursor-not-allowed">
                    {sending ? (
                      <><LoaderCircle className="w-5 h-5 animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="w-5 h-5" /> Send inquiry</>
                    )}
                  </button>
                  <p className="mt-4 text-sm text-muted text-center">
                    Prefer to talk now? Call us at {venue.phone}.
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, required, type = 'text', value, onChange, placeholder, min }:
  { label: string; required?: boolean; type?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string; min?: number }) {
  const id = `f-${label.toLowerCase().replace(/[^a-z]+/g, '-')}`;
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      <input id={id} type={type} value={value} onChange={onChange} placeholder={placeholder} min={min}
        className={inputCls} />
      {required && <span className="sr-only">required</span>}
    </div>
  );
}

/* ---------- Footer ---------- */

export function Footer({ goTo }: { goTo: (id: string) => void }) {
  return (
    <footer className="bg-deep text-cream/70 overflow-hidden">
      <div className="zari" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 pt-16 pb-6 grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Logo full className="w-60 h-48" />
          </div>
          <p lang="mr" className="font-marathi text-gold-light mb-3">॥ श्री गणेशाय नमः ॥</p>
          <p className="max-w-xs">
            {venue.tagline}. Solapur's trusted destination for weddings, receptions and
            celebrations of every size.
          </p>
        </div>
        <div>
          <h4 className="font-serif text-2xl text-gold-light mb-5">Explore</h4>
          <ul className="space-y-3">
            {navLinks.map(([label, id]) => (
              <li key={id}>
                <button onClick={() => goTo(id)} className="hover:text-gold-light transition-colors">{label}</button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-2xl text-gold-light mb-5">Reach us</h4>
          <ul className="space-y-4">
            <li className="flex gap-3"><MapPin className="w-5 h-5 text-gold mt-0.5 shrink-0" strokeWidth={1.5} /> {venue.address}</li>
            <li className="flex gap-3 items-center"><Phone className="w-5 h-5 text-gold shrink-0" strokeWidth={1.5} /> {venue.phone}</li>
            <li className="flex gap-3 items-center"><Mail className="w-5 h-5 text-gold shrink-0" strokeWidth={1.5} /> <span className="break-all">{venue.email}</span></li>
          </ul>
          <SocialLinks className="mt-6" />
        </div>
      </div>
      <Reveal variant="fade">
        <p aria-hidden="true"
          className="ghost-text-light select-none text-center font-serif leading-[0.9] text-[15vw] whitespace-nowrap mt-6 -mb-[2.2vw]">
          Vitthal Rukmani
        </p>
      </Reveal>
      <div className="relative max-w-7xl mx-auto px-5 pb-10">
        <div className="border-t border-gold/20 pt-6 text-sm text-cream/45 text-center">
          © {new Date().getFullYear()} Vitthal Rukmani Palace & Garden. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
