import { CtaBand, PageHero, Statement } from '@/components/Scroll';
import { Timeline, Values } from '@/components/Blocks';
import { About as Story, StatsBar, Testimonials } from '@/sections';
import type { PageProps } from '@/pages/types';

export default function About({ goTo }: PageProps) {
  return (
    <>
      <PageHero title="Our family, your celebration" sub="From a family orchard to one of Maharashtra's most loved venues, three generations have hosted yours." ghost="कुटुंब" />
      <Story />
      <Timeline />
      <Values />
      <Statement text="We never counted weddings. We remembered them: the haldi on the lawn, the laughter in the hall, the vidaai under the lights." />
      <StatsBar />
      <Testimonials />
      <CtaBand goTo={goTo} />
    </>
  );
}
