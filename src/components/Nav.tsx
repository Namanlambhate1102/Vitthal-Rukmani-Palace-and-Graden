import { SocialLinks } from '@/components/Social';
import { useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { venue } from '@/data/venue';
import { Mandala } from '@/components/Mandala';
import { gsap, useGsap } from '@/lib/gsap';

const links = [['Our story', 'about'], ['Spaces', 'spaces'], ['Celebrations', 'celebrations'], ['Experience', 'experience'], ['Gallery', 'gallery']];
const all = [['Home', 'home'], ...links, ['Contact', 'contact']];

interface Props { route: string; scrolled: boolean; menuOpen: boolean; setMenuOpen: (v: boolean) => void; goTo: (id: string) => void }

/** Logo on the left, page links on the right. Collapses to a full-screen menu below 1280px. */
export function Header({ route, scrolled, menuOpen, setMenuOpen, goTo }: Props) {
  const active = (id: string) => route === (id === 'home' ? '/' : `/${id}`);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useGsap(() => {
    if (menuOpen) gsap.from('.m-link', { y: 46, opacity: 0, stagger: 0.07, duration: 0.8, ease: 'power3.out', delay: 0.15 });
  }, [menuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-[60]">
      <div className={`transition-colors duration-300 ${scrolled || menuOpen ? 'bg-deep/95 backdrop-blur border-b border-gold/30' : 'bg-gradient-to-b from-deep/85 to-transparent'}`}>
        <div className="max-w-7xl mx-auto px-5 xl:px-8 h-[72px] xl:h-20 flex items-center justify-between gap-6">
          <button onClick={() => goTo('home')} aria-label="Vitthal Rukmani Palace, home" className="flex items-center gap-3 text-left shrink-0">
            <img src="/logo-header.png" alt="Vitthal Rukmani Palace & Garden" className="h-12 xl:h-14 w-auto" />
          </button>
          <nav aria-label="Main" className="hidden xl:flex items-center gap-9">
            {links.map(([label, id]) => (
              <button key={id} onClick={() => goTo(id)} aria-current={active(id) ? 'page' : undefined}
                className="group relative py-2 text-[15px] text-cream/85 hover:text-gold-light transition-colors aria-[current=page]:text-gold-light">
                {label}
                <span className={`absolute left-1/2 -bottom-0.5 w-1.5 h-1.5 -translate-x-1/2 rotate-45 bg-gold transition-all duration-300 ${active(id) ? 'opacity-100 scale-100' : 'opacity-0 scale-0 group-hover:opacity-60 group-hover:scale-100'}`} />
              </button>
            ))}
            <button onClick={() => goTo('contact')} className="btn-gold !px-6 !py-2.5">Book a date</button>
          </nav>
          <button className="xl:hidden text-cream p-2 -mr-2" onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="xl:hidden fixed inset-0 top-[72px] bg-royal overflow-y-auto px-8 pt-8 pb-12">
          <div className="pointer-events-none absolute -right-1/3 top-1/4 w-[120vw] max-w-[900px] text-gold opacity-[0.08]"><Mandala spin className="w-full h-auto" /></div>
          <nav aria-label="Mobile" className="relative flex flex-col max-w-xl">
            {all.map(([label, id]) => (
              <button key={id} onClick={() => goTo(id)} aria-current={active(id) ? 'page' : undefined}
                className="m-link text-left font-serif text-4xl py-3 border-b border-gold/20 text-cream aria-[current=page]:text-gold-light">
                {label}
              </button>
            ))}
          </nav>
          <p className="relative m-link mt-8 text-cream/70">{venue.phone}<br />{venue.hours}</p>
          <SocialLinks className="relative mt-5" />
        </div>
      )}
    </header>
  );
}
