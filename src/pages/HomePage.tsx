import { HeroSection } from '../sections/HeroSection';
import { MarqueeSection } from '../sections/MarqueeSection';
import { WorkDeckSection } from '../sections/WorkDeckSection';
import { AboutSection } from '../sections/AboutSection';
import { NumbersSection } from '../sections/NumbersSection';
import { StackSection } from '../sections/StackSection';
import { ServicesSection } from '../sections/ServicesSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { LabSection } from '../sections/LabSection';
import { ReviewsSection } from '../sections/ReviewsSection';
import { WritingSection } from '../sections/WritingSection';
import { FaqSection } from '../sections/FaqSection';
import { StartProject } from '../components/StartProject';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <WorkDeckSection />
      <AboutSection />
      <NumbersSection />
      <StackSection />
      <ServicesSection />
      <ExperienceSection />
      <LabSection />
      <ReviewsSection />
      <WritingSection />
      <FaqSection />
      <StartProject />
    </>
  );
}
