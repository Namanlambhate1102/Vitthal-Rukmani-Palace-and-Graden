import { WhatsAppButton } from '@/components/Social';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Logo } from '@/components/Emblem';
import { Gates } from '@/components/Gates';
import { FloatingCta, ScrollProgress } from '@/components/Chrome';
import { Header } from '@/components/Nav';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Spaces from '@/pages/Spaces';
import Celebrations from '@/pages/Celebrations';
import Experience from '@/pages/Experience';
import Gallery from '@/pages/Gallery';
import Contact from '@/pages/Contact';
import { gsap, prefersReduced, ScrollTrigger } from '@/lib/gsap';
import { Footer } from '@/sections';
import type { ComponentType } from 'react';
import type { PageProps } from '@/pages/types';

const PATHS = ['/', '/about', '/spaces', '/celebrations', '/experience', '/gallery', '/contact'];
const ALIAS: Record<string, string> = { home: '/', tours: '/experience', journey: '/experience', faqs: '/contact' };
const TITLES: Record<string, string> = {
  '/': 'Wedding & Event Venue, Solapur', '/about': 'Our story', '/spaces': 'Halls, lawns & banquet',
  '/celebrations': 'Celebrations we host', '/experience': 'The experience', '/gallery': 'Gallery', '/contact': 'Book your date',
};
const read = () => {
  const p = window.location.hash.slice(1) || '/';
  return PATHS.includes(p) ? p : '/';
};

export default function App() {
  const [route, setRoute] = useState(read);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ready, setReady] = useState(false);
  const curtain = useRef<HTMLDivElement>(null);
  const routeRef = useRef(route);
  const onOpen = useCallback(() => setReady(true), []);

  useEffect(() => {
    const onHash = () => {
      const r = read();
      routeRef.current = r;
      setRoute(r);
      setMenuOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 40);
    let t = 0;
    const onLoad = () => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 250); };
    onScroll();
    window.addEventListener('hashchange', onHash);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('load', onLoad, true);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('load', onLoad, true);
    };
  }, []);

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [route]);

  useEffect(() => {
    document.title = `${TITLES[route]} | Vitthal Rukmani Palace & Garden`;
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(t);
  }, [route, ready]);

  /** Page changes sweep a royal curtain across the screen, then lift it on the new page. */
  const goTo = useCallback((id: string) => {
    setMenuOpen(false);
    const target = ALIAS[id] ?? `/${id}`;
    const next = PATHS.includes(target) ? target : '/';
    if (next === routeRef.current) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const c = curtain.current;
    if (!c || prefersReduced()) { window.location.hash = next; return; }
    gsap.timeline()
      .set(c, { display: 'flex', yPercent: 100 })
      .to(c, { yPercent: 0, duration: 0.7, ease: 'power3.inOut' })
      .add(() => { window.location.hash = next; })
      .to(c, { yPercent: -100, duration: 0.7, ease: 'power3.inOut', delay: 0.25 })
      .set(c, { display: 'none' });
  }, []);

  const pages: Record<string, ComponentType<PageProps>> = {
    '/': Home, '/about': About, '/spaces': Spaces, '/celebrations': Celebrations,
    '/experience': Experience, '/gallery': Gallery, '/contact': Contact,
  };
  const Page = pages[route];

  return (
    <div className={`min-h-screen bg-cream text-ink font-sans ${ready ? 'is-ready' : ''}`}>
      <Gates onOpen={onOpen} />
      <div ref={curtain} aria-hidden="true" className="fixed inset-0 z-[95] hidden items-center justify-center bg-royal">
        <Logo full className="w-56 h-48" />
      </div>
      <ScrollProgress />
      <WhatsAppButton />
      <Header route={route} menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrolled={scrolled} goTo={goTo} />
      <main key={route}><Page goTo={goTo} ready={ready} /></main>
      <Footer goTo={goTo} />
      <FloatingCta goTo={goTo} />
    </div>
  );
}
