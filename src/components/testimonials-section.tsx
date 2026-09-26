/**
 * Verified Client Proof & Testimonials Component
 *
 * This feature module renders Section 04 of the A1 Services homepage:
 * - Visual Hierarchy Role: Supportive / Proof (Quiet, high-credibility valley).
 * - Primary Notice: Authentic client pull-quotes describing specific projects (driveway protection, prompt haul-away, track loader clearing).
 * - Secondary Notice: Client attribution, verified location in Pinellas County, and project scope.
 * - Supporting Element: Clean section heading with subtle 5-star aggregate trust marker.
 * - Anti-Slop & Reductions: Replaced bulky card boxes with an editorial 3-column hairline-divided layout (`divide-x divide-[#202732]`). Subdued the "VERIFIED DISPATCH" technical index so it serves as quiet metadata rather than competing with the quote text.
 *
 * Use Cases:
 * 1. Prospective residential and commercial clients validating local reputation and property care.
 * 2. General contractors evaluating reliability for dumpster swaps and emergency dispatch.
 */

import { Star } from 'lucide-react';

export interface VerifiedReview {
  quote: string;
  name: string;
  location: string;
  project: string;
  dispatchId: string;
}

export const verifiedReviews: VerifiedReview[] = [
  {
    dispatchId: 'DISPATCH 01',
    quote:
      'Called at 8:00 AM and by 1:30 PM they had a 14-yard dump trailer positioned perfectly on our paver driveway with wood boards underneath. Hauled away an entire kitchen demolition without a single scratch on our property.',
    name: 'Sarah M.',
    location: 'St. Petersburg, FL',
    project: 'Kitchen Demolition & Shingle Removal',
  },
  {
    dispatchId: 'DISPATCH 02',
    quote:
      'As a general contractor in Pinellas, I depend on fast swaps. A1 drops their army green dump trailer on schedule and hauls it the moment we finish loading. Hands down the most reliable hauling partner in Tampa Bay.',
    name: 'Dave R.',
    location: 'Clearwater, FL',
    project: 'Commercial Remodel Debris',
  },
  {
    dispatchId: 'DISPATCH 03',
    quote:
      'Their crew cleared out overgrown Brazilian peppers, brush, and concrete footers from our commercial property using their track loader in less than a day. Straightforward pricing, professional operator, zero nonsense.',
    name: 'Melissa T.',
    location: 'Dunedin, FL',
    project: 'Lot Clearing & Skid Steer Grading',
  },
];

/**
 * TestimonialsSection renders the verified client proof section.
 *
 * @returns {JSX.Element} The rendered testimonials module.
 */
export function TestimonialsSection() {
  console.info('[TestimonialsSection] Rendering client proof section');

  return (
    <section
      id="reviews-section"
      aria-labelledby="reviews-heading"
      className="border-b border-[#242C37] bg-[#0A0D11] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Quiet Authority */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#202732]">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-primary" />
              <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-primary">
                04. VERIFIED CLIENT PROOF
              </span>
            </div>
            <h2
              id="reviews-heading"
              className="mt-3.5 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.94] [text-wrap:balance]"
            >
              <span>PROVEN PERFORMANCE</span>
              <span className="block text-[#C5CAD4] mt-1 sm:mt-1.5">ACROSS PINELLAS COUNTY.</span>
            </h2>
          </div>

          {/* Understated 5-Star Rating Trust Indicator */}
          <div className="flex items-center gap-2.5 pb-1">
            <div className="flex gap-1 text-primary" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary" />
              ))}
            </div>
            <span className="font-mono text-xs font-bold text-white tracking-[0.12em] uppercase tabular-nums">
              5.0 RATED
            </span>
            <span className="font-mono text-xs text-[#707B8C] tracking-[0.06em] tabular-nums">
              • 100+ VERIFIED JOBS
            </span>
          </div>
        </div>

        {/* Editorial Pull-Quote Grid: Hairline Divisions, No Cards Within Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#202732]">
          {verifiedReviews.map((review) => (
            <figure
              key={review.name}
              className="py-6 md:py-0 md:px-8 first:pl-0 last:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#8A93A2] tabular-nums font-semibold">
                    {review.dispatchId}
                  </span>
                  <span className="font-mono text-[0.68rem] text-[#707B8C] uppercase tracking-[0.12em]">
                    {review.location}
                  </span>
                </div>

                <blockquote className="font-sans text-sm sm:text-[0.9375rem] leading-[1.65] text-[#EDEDEA] font-normal [text-wrap:pretty]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 pt-4 border-t border-[#1C222C]">
                <p className="font-display text-sm font-bold uppercase tracking-[0.06em] text-white">
                  {review.name}
                </p>
                <p className="font-mono text-[0.72rem] text-[#8A93A2] uppercase tracking-[0.10em] mt-0.5">
                  {review.project}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
