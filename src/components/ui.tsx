import { useLayoutEffect, useRef, useState } from 'react';
import { SplitWords, Reveal } from '@/components/Reveal';
import { useInView } from '@/lib/motion';

export function Ornament({ light, left }: { light?: boolean; left?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.6 });
  const line = light ? 'bg-gold/60' : 'bg-gold-dark/50';
  return (
    <div ref={ref} aria-hidden="true"
      className={`orn flex items-center gap-3 mt-6 ${left ? 'justify-start' : 'justify-center'} ${inView ? 'in' : ''}`}>
      <span className={`orn-l h-px w-14 ${line}`} />
      <span className="orn-d w-2 h-2 rotate-45 bg-gold" />
      <span className={`orn-r h-px w-14 ${line}`} />
    </div>
  );
}

export function SectionHeading({ title, sub, light }: { title: string; sub?: string; light?: boolean }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16">
      <h2 className={`font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] ${light ? 'text-cream' : 'text-royal'}`}>
        <SplitWords text={title} />
      </h2>
      <Ornament light={light} />
      {sub && (
        <Reveal variant="fade" delay={0.3}>
          <p className={`mt-6 text-lg max-w-xl mx-auto ${light ? 'text-cream/75' : 'text-muted'}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Palace-arch scalloped edge. It reads the colour of whatever section sits above and hangs into this one. */
export function Scallop({ color = '#F7F3EB' }: { color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [c, setC] = useState(color);
  useLayoutEffect(() => {
    let n: HTMLElement | null = ref.current?.parentElement ?? null;
    let prev: Element | null = null;
    while (n && !(prev = n.previousElementSibling)) n = n.parentElement;
    for (let el = prev as HTMLElement | null; el; el = el.firstElementChild as HTMLElement | null) {
      const bg = getComputedStyle(el).backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') { setC(bg); return; }
    }
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="absolute top-0 inset-x-0 h-6 z-10 pointer-events-none"
      style={{
        backgroundImage: `radial-gradient(circle at 24px 0, ${c} 23px, transparent 24px)`,
        backgroundSize: '48px 24px',
        backgroundRepeat: 'repeat-x',
      }} />
  );
}
