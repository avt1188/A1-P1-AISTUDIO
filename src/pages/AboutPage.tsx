/**
 * About Page Component
 *
 * Operational background and company standards for A1 Services:
 * - Founded on local Pinellas County hard work, honest upfront pricing, and real commercial equipment
 * - Verified operational values: Honesty First, Community Focus, Responsible Eco-Disposal, High Standards
 * - Fleet capabilities and certified equipment operation
 */

import { Award, HeartHandshake, Recycle, Users, ShieldCheck, Truck } from 'lucide-react';
import { PageHero } from '@/src/components/page-hero';
import { CtaBand } from '@/src/components/cta-band';
import { siteConfig } from '@/src/lib/site-config';
import { FleetSpecBar } from '@/src/components/fleet-spec-bar';

const values = [
  {
    icon: HeartHandshake,
    title: 'Upfront Honest Pricing',
    body: 'Guaranteed transparent quotes with zero hidden disposal or mileage fees. You know the exact price before our rigs mobilize.',
  },
  {
    icon: Users,
    title: 'Local Pinellas Ownership',
    body: 'We are your neighbors in St. Pete, Clearwater, and Largo. We treat your property, driveway, and neighborhood with genuine care.',
  },
  {
    icon: Recycle,
    title: 'Eco-Responsible Disposal',
    body: 'We sort materials for recycling and donate usable goods to local charities to divert clean items away from Florida landfills.',
  },
  {
    icon: ShieldCheck,
    title: 'Driveway Protection Guaranteed',
    body: 'We deploy heavy timber boards beneath our dump trailers to ensure your pavers, concrete, and asphalt remain undamaged.',
  },
];

/**
 * AboutPage renders the company background and operational ethics.
 *
 * @returns {JSX.Element} The rendered about page.
 */
export function AboutPage() {
  console.info('[AboutPage] Rendering company background and values');

  return (
    <>
      <PageHero
        eyebrow="03. COMPANY BACKGROUND"
        title="About A1 Services"
        description="A locally owned commercial hauling fleet built on real machinery, upfront rates, and doing the job right every single time."
      />

      {/* Story & Fleet Rig Photography */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        <div className="lg:col-span-6 relative aspect-[4/3] w-full overflow-hidden border border-[#2A3340] bg-[#0E1217] rounded-[2px]">
          <img
            src="/images/about-crew.png"
            alt="The A1 Services crew and commercial equipment"
            className="h-full w-full object-cover cinematic-img"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="lg:col-span-6">
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-5 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-primary font-bold">
              ESTABLISHED IN PINELLAS
            </span>
          </div>

          <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.94] [text-wrap:balance]">
            <span>BUILT ON HARD WORK &amp;</span>
            <span className="block text-[#C5CAD4] mt-1 sm:mt-1.5">DEPENDABLE EQUIPMENT.</span>
          </h2>

          <div className="mt-4 sm:mt-5 space-y-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#9DA3AF]">
            <p>
              {siteConfig.name} started with a heavy-duty commercial truck, a hydraulic dump trailer, and an unbreakable promise: show up on time, quote honestly, and haul away the mess completely.
            </p>
            <p>
              Today we deploy dedicated Chevrolet 1500 commercial rigs, 14,000-lb GVWR hydraulic dump trailers, and rubber track loaders for residential cleanouts, contractor demo hauling, and emergency hurricane response throughout Pinellas County and Tampa Bay.
            </p>
            <p>
              When you call {siteConfig.name}, you deal directly with experienced operators who take pride in leaving every jobsite swept, clean, and in pristine condition. {siteConfig.tagline}.
            </p>
          </div>
        </div>
      </section>

      {/* Verified Metrics Strip */}
      <FleetSpecBar />

      {/* Operational Values (Clean Hairline Grid, No AI Floating Cards) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="pb-10 border-b border-[#242C37]">
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-5 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-primary font-bold">
              OPERATIONAL CODE
            </span>
          </div>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.96] [text-wrap:balance]">
            STANDARDS WE STAND BEHIND
          </h2>
        </div>

        {/* Architectural Operational Code Ledger (Fewer Containers, Simple Dividers, Strong Typography) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#202732] border-b border-[#202732] pb-12">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="py-6 sm:py-0 sm:px-6 lg:px-8 first:pl-0 last:pr-0 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-2xl font-bold tracking-tight text-primary tabular-nums">
                  0{i + 1}.
                </span>
                <h3 className="font-display mt-3 text-xl font-bold uppercase tracking-[0.02em] text-white">
                  {v.title}
                </h3>
                <p className="font-sans mt-3 text-xs sm:text-[13px] leading-relaxed text-[#9DA3AF]">
                  {v.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
