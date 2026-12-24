import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { journey } from '@/data/venue';
import { Parallax, Reveal } from '@/components/Reveal';
import { Scallop, SectionHeading } from '@/components/ui';
import { useInView } from '@/lib/motion';
import { gsap, useGsap } from '@/lib/gsap';

function JourneyItem({ j, left }: { j: (typeof journey)[number]; left: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.5, rootMargin: '0px 0px -15% 0px' });
  return (
    <div ref={ref} className="relative md:grid md:grid-cols-2 md:gap-28 pl-12 md:pl-0 pb-20 last:pb-0">
      <span className={`absolute left-[15px] md:left-1/2 top-2 -translate-x-1/2 w-4 h-4 rotate-45 border border-gold-dark transition-all duration-700 ${
        inView ? 'bg-gold scale-125 shadow-[0_0_0_7px_rgba(212,175,55,0.25)]' : 'bg-cream'
      }`} />
      <Reveal variant={left ? 'left' : 'right'}
        className={left ? 'md:col-start-1 md:row-start-1 md:text-right' : 'md:col-start-2 md:row-start-1'}>
        <h3 className="font-serif text-4xl text-royal leading-tight">{j.title}</h3>
        <p className={`mt-2 inline-flex items-center gap-2 text-gold-dark font-medium ${left ? 'md:flex-row-reverse' : ''}`}>
          <MapPin className="w-4 h-4" strokeWidth={1.75} /> {j.place}
        </p>
        <p className={`mt-4 text-muted max-w-md ${left ? 'md:ml-auto' : ''}`}>{j.text}</p>
      </Reveal>
      <Reveal variant="arch" delay={0.15}
        className={`mt-8 md:mt-0 ${left ? 'md:col-start-2 md:row-start-1' : 'md:col-start-1 md:row-start-1 md:justify-self-end'}`}>
        <div className="w-44 sm:w-52 rounded-t-full border border-gold-dark/50 p-1.5">
          <img src={j.image} alt={`${j.title} at ${j.place}`} loading="lazy"
            className="w-full h-60 sm:h-72 object-cover rounded-t-full" />
        </div>
      </Reveal>
    </div>
  );
}

/** A scroll-drawn timeline following a wedding from first ritual to farewell. */
export function Journey() {
  const wrap = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useGsap(() => {
    gsap.fromTo(fill.current, { scaleY: 0, xPercent: -50 }, {
      scaleY: 1, xPercent: -50, ease: 'none',
      scrollTrigger: { trigger: wrap.current, start: 'top 55%', end: 'bottom 55%', scrub: true },
    });
  }, []);

  return (
    <section id="journey" className="relative py-32 px-5 overflow-hidden">
      <Scallop color="#80011F" />
      <Parallax speed={0.12} className="pointer-events-none absolute -right-[3%] top-28 select-none">
        <span aria-hidden="true" className="ghost-text font-marathi block text-[26vw] leading-none">विवाह</span>
      </Parallax>
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading title="Follow the celebration, ritual by ritual"
          sub="Every ceremony finds its own setting across our grounds, from the first haldi to the last farewell." />
        <div ref={wrap} className="relative">
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gold-dark/25" aria-hidden="true" />
          <div ref={fill} aria-hidden="true"
            className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px origin-top bg-gold" />
          {journey.map((j, i) => (
            <JourneyItem key={j.title} j={j} left={i % 2 === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
