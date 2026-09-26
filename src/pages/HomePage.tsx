/**
 * HomePage Component
 *
 * Primary commercial landing page for A1 Services commercial hauling & dumpster operations in Pinellas County, FL.
 * Orchestrates the editorial rhythm and visual hierarchy across 7 distinct sections:
 *
 * - 1. Cinematic Hero Section [PEAK 1: Strongest Visual Moment]:
 *      White Chevrolet Silverado 1500 with black heavy-duty rims + army green 14,000-lb GVWR hydraulic dump trailer,
 *      distressed "YOU CALL / WE HAUL" display typography, and prominent commercial fleet dispatch quote module.
 *
 * - 2. Fleet Specification Bar [VALLEY 1: Operational Information / Quieter]:
 *      Architectural datum line featuring 4 verified quantitative metrics in JetBrains Mono (14,000 LBS GVWR,
 *      5,000+ dispatches, 10+ years experience, 100% insured) with hairline divisions.
 *
 * - 3. Commercial Capabilities Catalog [PEAK 2: Strong Visual Moment]:
 *      4 full-bleed photographic service panels (01. Hauling & Rental, 02. Debris & Junk Removal,
 *      03. Tree & Lot Clearing, 04. Storm Cleanup) with technical engineering specs.
 *
 * - 4. Purpose-Built Equipment & Machinery Showcase [SUB-PEAK: Machinery Anchor]:
 *      Deep-dive mechanical specs into the client's actual rig and trailer (scissor hoist, payload capacity,
 *      Dexter 7k axles, driveway protection timbers).
 *
 * - 5. Operational Dependability: Why Choose A1 Services [VALLEY 2: Operational Information / Quieter]:
 *      Authentic documentary crew photography paired with 4 core commitments (commercial fleet, upfront pricing,
 *      same-day dispatch, guaranteed driveway protection).
 *
 * - 6. Verified Client Proof & Testimonials [SUPPORTIVE: High-Credibility Valley]:
 *      Hairline-divided 3-column editorial pull-quotes detailing actual residential and contractor jobs in St. Petersburg,
 *      Clearwater, and Dunedin.
 *
 * - 7. High-Impact Commercial CTA Band [PEAK 3: High-Impact Action Finale]:
 *      Commanding closing banner driving immediate quote requests and direct phone dispatch.
 */

import { CinematicHero } from '@/src/components/cinematic-hero';
import { FleetSpecBar } from '@/src/components/fleet-spec-bar';
import { EditorialServices } from '@/src/components/editorial-services';
import { FleetShowcase } from '@/src/components/fleet-showcase';
import { WhyChooseSection } from '@/src/components/why-choose-section';
import { TestimonialsSection } from '@/src/components/testimonials-section';
import { CtaBand } from '@/src/components/cta-band';

/**
 * HomePage renders the primary customer journey for A1 Services.
 *
 * @returns {JSX.Element} The rendered homepage.
 */
export function HomePage() {
  console.info('[HomePage] Rendering A1 Services commercial homepage with art-directed visual hierarchy');

  return (
    <main id="main-content" className="flex flex-col">
      {/* 1. Cinematic Hero [PEAK 1: Strongest Visual Moment] */}
      <CinematicHero />

      {/* 2. Industrial Fleet Performance & Verification Bar [VALLEY 1: Operational / Quieter] */}
      <FleetSpecBar />

      {/* 3. Commercial Capabilities & Services [PEAK 2: Strong Visual Moment] */}
      <EditorialServices />

      {/* 4. Real Machinery & Equipment Showcase [SUB-PEAK: Machinery Anchor] */}
      <FleetShowcase />

      {/* 5. Why Choose A1 Services: Operational Dependability [VALLEY 2: Operational / Quieter] */}
      <WhyChooseSection />

      {/* 6. Client Verification & Testimonials [SUPPORTIVE: High-Credibility Valley] */}
      <TestimonialsSection />

      {/* 7. Commercial High-Impact CTA Band [PEAK 3: High-Impact Action Finale] */}
      <CtaBand />
    </main>
  );
}
