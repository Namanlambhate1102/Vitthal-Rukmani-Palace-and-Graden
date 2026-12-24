import { Journey } from '@/components/Journey';
import { CtaBand, PageHero } from '@/components/Scroll';
import { VisitPlan } from '@/components/Blocks';
import { VideoTours } from '@/sections';
import type { PageProps } from '@/pages/types';

export default function Experience({ goTo }: PageProps) {
  return (
    <>
      <PageHero title="Walk the day before it happens" sub="Follow a wedding ritual by ritual, then step inside our two most-loved spaces on video." ghost="अनुभव" />
      <Journey />
      <VideoTours goTo={goTo} />
      <VisitPlan goTo={goTo} />
      <CtaBand goTo={goTo} />
    </>
  );
}
