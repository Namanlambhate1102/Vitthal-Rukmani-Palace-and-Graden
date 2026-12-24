import { CtaBand, PageHero } from '@/components/Scroll';
import { Gallery as Photos } from '@/sections';
import type { PageProps } from '@/pages/types';

export default function Gallery({ goTo }: PageProps) {
  return (
    <>
      <PageHero title="Moments made at the palace" sub="Weddings, receptions and celebrations hosted on our grounds. Filter by what you want to see." ghost="क्षण" />
      <Photos />
      <CtaBand goTo={goTo} />
    </>
  );
}
