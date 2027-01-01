import { CinematicHero } from '../components/home/cinematic-hero';
import { EditorialServices } from '../components/home/editorial-services';
import { ProcessSection } from '../components/home/process-section';
import { FleetShowcase } from '../components/home/fleet-showcase';
import { WhyChooseSection } from '../components/home/why-choose-section';
import { RecentWork } from '../components/home/recent-work';
import { TestimonialsSection } from '../components/home/testimonials-section';

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <EditorialServices />
      <ProcessSection />
      <FleetShowcase />
      <WhyChooseSection />
      <RecentWork />
      <TestimonialsSection />
    </>
  );
}
