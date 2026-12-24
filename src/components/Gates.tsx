import { useEffect, useState } from 'react';
import { Emblem } from '@/components/Emblem';
import { useReducedMotion } from '@/lib/motion';

/** Opening sequence: two palace doors part to reveal the site. Click anywhere to skip. */
export function Gates({ onOpen }: { onOpen: () => void }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<'closed' | 'open' | 'gone'>(reduced ? 'gone' : 'closed');

  useEffect(() => {
    if (reduced) {
      onOpen();
      return;
    }
    document.body.style.overflow = 'hidden';
    const t1 = setTimeout(() => setPhase('open'), 1700);
    const t2 = setTimeout(() => setPhase('gone'), 3700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = '';
    };
  }, [reduced, onOpen]);

  useEffect(() => {
    if (phase === 'open') onOpen();
    if (phase === 'gone') document.body.style.overflow = '';
  }, [phase, onOpen]);

  if (phase === 'gone') return null;
  const open = phase === 'open';
  const door =
    'absolute inset-y-0 w-1/2 bg-royal overflow-hidden transition-transform duration-[1900ms] ease-[cubic-bezier(.77,0,.18,1)]';

  return (
    <div className="fixed inset-0 z-[100]" onClick={() => setPhase((p) => (p === 'closed' ? 'open' : p))}
      role="presentation">
      <div className={`${door} left-0 border-r border-gold/70 ${open ? '-translate-x-full' : ''}`}>
        <div className="absolute inset-3 border border-gold/30" />
        <Emblem className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 h-[88vh] w-[88vh] text-gold/30" />
      </div>
      <div className={`${door} right-0 border-l border-gold/70 ${open ? 'translate-x-full' : ''}`}>
        <div className="absolute inset-3 border border-gold/30" />
        <Emblem className="absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 h-[88vh] w-[88vh] text-gold/30" />
      </div>
      <div className={`absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-opacity duration-500 ${open ? 'opacity-0' : 'opacity-100'}`}>
        <p lang="mr" className="gate-in font-marathi text-gold-light text-2xl" style={{ animationDelay: '0.2s' }}>स्वागतम्</p>
        <h2 className="gate-in font-serif text-cream text-4xl sm:text-6xl mt-5 leading-tight" style={{ animationDelay: '0.5s' }}>
          Vitthal Rukmani
          <span className="block">Palace & Garden</span>
        </h2>
        <span className="gate-in mt-8 w-px h-16 bg-gold" style={{ animationDelay: '0.9s' }} />
        <p className="gate-in text-cream/60 text-sm mt-4" style={{ animationDelay: '1.1s' }}>Tap to enter</p>
      </div>
    </div>
  );
}
