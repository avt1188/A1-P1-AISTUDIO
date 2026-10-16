/**
 * Why Choose A1 Services Component
 *
 * This feature module renders Section 03 of the A1 Services homepage:
 * - Visual Hierarchy Role: Operational Information / Quieter Valley.
 * - Primary Notice: Authentic documentary photography of the Pinellas crew and the commanding headline.
 * - Secondary Notice: 4 core operational commitments (Commercial Fleet, Guaranteed Upfront Pricing, Same-Day Dispatch, Driveway Protection).
 * - Supporting Copy: Concrete operational details (heavy timber jack runners, pre-mobilization written quotes, rubber track machinery).
 * - Anti-Slop & Reductions: Removed floating corner pill badge from the crew photo; replaced boxy icon containers with clean, typographic layout.
 *
 * Use Cases:
 * 1. Homeowners needing reassurance that their paver or concrete driveway won't crack under heavy dump trailers.
 * 2. General contractors seeking reliable dispatch without billing surprises or dump fee markups.
 */

import { ShieldCheck, Truck, Clock, DollarSign } from 'lucide-react';

export interface WhyChooseItem {
  icon: typeof Truck;
  index: string;
  title: string;
  description: string;
}

export const whyChooseItems: WhyChooseItem[] = [
  {
    icon: Truck,
    index: '01',
    title: 'Commercial Fleet & Heavy Machinery',
    description:
      'We run dedicated Chevrolet commercial rigs, 14,000-lb hydraulic dump trailers, and rubber track skid steers. Purpose-built machinery engineered for demanding residential and commercial job sites.',
  },
  {
    icon: DollarSign,
    index: '02',
    title: 'Guaranteed Upfront Pricing',
    description:
      'Clear, written quotes before mobilization. No surprise tipping fees, hidden fuel charges, or mileage surcharges at the end of the job.',
  },
  {
    icon: Clock,
    index: '03',
    title: 'Same-Day & Next-Day Dispatch',
    description:
      'Centrally staged in Pinellas County with direct operator communication. When you call, our trucks roll without administrative delays.',
  },
  {
    icon: ShieldCheck,
    index: '04',
    title: 'Driveway Protection Guaranteed',
    description:
      'We deploy heavy 2×10 timber runner boards beneath every trailer jack and wheel set to guarantee your concrete, pavers, and asphalt stay undamaged.',
  },
];

/**
 * WhyChooseSection renders the operational trust section of the homepage.
 *
 * @returns {JSX.Element} The rendered Why Choose Us section.
 */
export function WhyChooseSection() {
  console.info('[WhyChooseSection] Rendering operational dependability section');

  return (
    <section
      id="why-choose-us-section"
      aria-labelledby="why-choose-heading"
      className="border-b border-[#242C37] bg-[#070809] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Clean Documentary Image Lockup (No Floating AI Badges) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#242C37] bg-[#0A0D11] rounded-[2px]">
              <img
                src="/images/about-crew.png"
                alt="A1 Services professional commercial hauling crew in Pinellas County"
                className="h-full w-full object-cover cinematic-img"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              {/* Subtle bottom gradient to ground the frame */}
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070809]/90 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#8A93A2] font-mono">
                <span className="tracking-[0.16em] uppercase">PINELLAS OPERATOR</span>
                <span className="tracking-[0.16em] uppercase">CREW &amp; EQUIPMENT</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Differentiators */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-primary" />
              <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-primary">
                03. OPERATIONAL DEPENDABILITY
              </span>
            </div>

            {/* Dominant Headline */}
            <h2
              id="why-choose-heading"
              className="mt-3.5 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.94] [text-wrap:balance]"
            >
              <span>THE CREW CONTRACTORS &amp;</span>
              <span className="block text-[#C5CAD4] mt-1 sm:mt-1.5">HOMEOWNERS TRUST.</span>
            </h2>

            {/* Measure-constrained supporting copy */}
            <p className="mt-4 sm:mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#9DA3AF]">
              When you hire A1 Services, you get dedicated owner-operators who respect your schedule, protect your driveway, and deliver transparent pricing on every dispatch.
            </p>

            {/* Editorial Operational Ledger (Hairline Divider Flow, No Container Grid) */}
            <div className="mt-8 divide-y divide-[#1E2530] border-t border-b border-[#202732]">
              {whyChooseItems.map((item) => (
                <div key={item.title} className="py-5 sm:py-6 first:pt-6 last:pb-6 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
                  <div className="flex items-center gap-2 sm:w-1/3 shrink-0">
                    <span className="font-mono text-xs font-bold text-primary tabular-nums">
                      {item.index}.
                    </span>
                    <h3 className="font-display text-base font-bold uppercase tracking-[0.02em] text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#9DA3AF] sm:w-2/3">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
