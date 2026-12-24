import { Spaces as Corridor } from '@/components/Spaces';
import { CtaBand, PageHero, Statement } from '@/components/Scroll';
import { CompareTable, SpaceDetails } from '@/components/Blocks';
import { Amenities } from '@/sections';
import type { PageProps } from '@/pages/types';

export default function Spaces({ goTo }: PageProps) {
  return (
    <>
      <PageHero title="Three settings, one palace" sub="A grand hall, an open garden and an elegant banquet, each ready for your family." ghost="महाल" />
      <Statement text="Scroll sideways through the palace, arch by arch." />
      <Corridor goTo={goTo} />
      <SpaceDetails goTo={goTo} />
      <CompareTable />
      <Amenities />
      <CtaBand goTo={goTo} />
    </>
  );
}
