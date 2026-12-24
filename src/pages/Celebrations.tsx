import { Marquee } from '@/components/Chrome';
import { CelebrationStack, CtaBand, PageHero } from '@/components/Scroll';
import { Included } from '@/components/Blocks';
import type { PageProps } from '@/pages/types';

export default function Celebrations({ goTo }: PageProps) {
  return (
    <>
      <PageHero title="Every occasion, beautifully held" sub="Weddings to birthdays, each celebration finds the setting that suits it." ghost="उत्सव" />
      <CelebrationStack goTo={goTo} />
      <Marquee />
      <Included />
      <CtaBand goTo={goTo} />
    </>
  );
}
