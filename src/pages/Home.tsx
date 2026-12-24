import { Marquee } from '@/components/Chrome';
import { ArchPortal, CtaBand, Doors, Statement } from '@/components/Scroll';
import { GalleryPreview, Process, SpacesPreview } from '@/components/Blocks';
import { Amenities, Hero, StatsBar, Testimonials } from '@/sections';
import type { PageProps } from '@/pages/types';

export default function Home({ goTo, ready }: PageProps) {
  return (
    <>
      <Hero goTo={goTo} ready={ready} />
      <StatsBar />
      <Marquee />
      <Statement text="For twenty-five years, families in Solapur have begun their lives together under our lamps, in our gardens and beneath our arches." />
      <ArchPortal />
      <SpacesPreview goTo={goTo} />
      <Process />
      <Amenities />
      <GalleryPreview goTo={goTo} />
      <Testimonials />
      <Doors goTo={goTo} />
      <CtaBand goTo={goTo} />
    </>
  );
}
