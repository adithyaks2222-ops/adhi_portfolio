import FadeContent from '../components/FadeContent';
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
      <FadeContent effect="fade" trigger="mount" duration={0.75} ease="power2.out">
        <HeroSection />
      </FadeContent>
      <FadeContent effect="fade" duration={0.8} ease="power2.out" threshold={0.05}>
        <MarqueeSection />
      </FadeContent>
      {/* Keep effect="fade" on sticky sections so filter/transform never breaks position: sticky */}
      <FadeContent effect="fade" duration={0.9} ease="power2.out" threshold={0.05}>
        <WorkDeckSection />
      </FadeContent>
      <FadeContent effect="focus" duration={1.1} ease="power2.out" threshold={0.08}>
        <AboutSection />
      </FadeContent>
      <FadeContent effect="focus" duration={1.0} ease="power2.out" threshold={0.08}>
        <NumbersSection />
      </FadeContent>
      <FadeContent effect="focus" duration={1.1} ease="power2.out" threshold={0.08}>
        <StackSection />
      </FadeContent>
      <FadeContent effect="focus" duration={1.1} ease="power2.out" threshold={0.08}>
        <ServicesSection />
      </FadeContent>
      <FadeContent effect="focus" duration={1.1} ease="power2.out" threshold={0.08}>
        <ExperienceSection />
      </FadeContent>
      <FadeContent effect="fade" duration={1.0} ease="power2.out" threshold={0.08}>
        <LabSection />
      </FadeContent>
      <FadeContent effect="focus" duration={1.1} ease="power2.out" threshold={0.08}>
        <ReviewsSection />
      </FadeContent>
      <FadeContent effect="focus" duration={1.1} ease="power2.out" threshold={0.08}>
        <WritingSection />
      </FadeContent>
      <FadeContent effect="fade" duration={0.9} ease="power2.out" threshold={0.08}>
        <FaqSection />
      </FadeContent>
      <FadeContent effect="focus" duration={1.1} ease="power2.out" threshold={0.08}>
        <StartProject />
      </FadeContent>
    </>
  );
}
