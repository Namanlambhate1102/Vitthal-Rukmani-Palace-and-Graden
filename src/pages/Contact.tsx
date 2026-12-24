import { PageHero } from '@/components/Scroll';
import { MapBlock } from '@/components/Blocks';
import { BookingSection, FaqSection } from '@/sections';

export default function Contact() {
  return (
    <>
      <PageHero title="Let's plan it together" sub="Share a few details and our team will call you within 24 hours." ghost="स्वागत" />
      <BookingSection />
      <MapBlock />
      <FaqSection />
    </>
  );
}
