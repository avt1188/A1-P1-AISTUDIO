/**
 * Commercial Fleet Showcase Component
 *
 * Highlights the verified machinery fleet operated by A1 Services:
 * - Visual Hierarchy Role: SUB-PEAK (Machinery Anchor).
 * - Primary Notice: Vehicle photography of the primary workhorses (7×14 ft Army Green Dump Trailer & White Silverado 1500 Commercial).
 * - Secondary Notice: Machinery titles and high-torque / payload engineering subtitles.
 * - Supporting Elements: 4-spec tabular grid with JetBrains Mono numbers and operational bullet points.
 * - Anti-Slop & Reductions: Removed floating badge on top of photography; converted unit designation into an editorial kicker above the title.
 *   Consolidated CTAs to a single dominant primary action with an understated secondary call link.
 *
 * Use Cases:
 * 1. Contractors inspecting axle configurations, hoist angles, and payload capacity.
 * 2. Property owners confirming driveway safety timber protocols before booking.
 */

import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from '@/src/lib/router';
import { buttonVariants } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';
import { siteConfig } from '@/src/lib/site-config';

export interface FleetUnit {
  id: string;
  tag: string;
  name: string;
  subtitle: string;
  image: string;
  specs: { label: string; value: string }[];
  highlights: string[];
}

export const fleetUnits: FleetUnit[] = [
  {
    id: 'dump-trailer-unit',
    tag: 'UNIT 01 • PRIMARY HAULER',
    name: '7×14 ft Army Green Hydraulic Dump Trailer',
    subtitle: '14,000 LB GVWR • Electric Scissor Hoist • Dual 7,000 LB Axles',
    image: '/images/a1-cinematic-hero.jpg',
    specs: [
      { label: 'Payload Capacity', value: '10,000+ lbs Net Payload' },
      { label: 'Deck Dimensions', value: '7 ft × 14 ft × 24 in Sides' },
      { label: 'Dump Mechanism', value: '45° Hydraulic Scissor Lift' },
      { label: 'Gate System', value: 'Double Barn Door & Spreader' },
    ],
    highlights: [
      'Heavy concrete, asphalt, dirt & demolition hauling',
      'Driveway protection timber boards deployed on every set-down',
      'Integrated roll-tarp for highway safety compliance',
    ],
  },
  {
    id: 'chevy-silverado-unit',
    tag: 'UNIT 02 • DISPATCH POWER RIG',
    name: 'White Chevrolet Silverado 1500 Commercial',
    subtitle: 'High-Torque V8 • Custom Black Heavy-Duty Rims • Class V Hitch',
    image: '/images/a1-fleet-hero.jpg',
    specs: [
      { label: 'Tow Rating', value: '13,300 lbs Max Rated Tow' },
      { label: 'Cab Configuration', value: 'Crew Cab Fleet Package' },
      { label: 'Traction System', value: '4WD Heavy Mechanical Locking' },
      { label: 'Emergency Kit', value: 'Strobe Lighting & Commercial Straps' },
    ],
    highlights: [
      'Pinellas County rapid dispatch & 24/7 hurricane standby',
      'Maneuvers tight residential alleys and commercial loading docks',
      'Equipped for heavy contractor and residential job sites',
    ],
  },
];

/**
 * FleetShowcase renders the equipment showcase section.
 *
 * @returns {JSX.Element} The rendered fleet showcase.
 */
export function FleetShowcase() {
  console.info('[FleetShowcase] Rendering commercial fleet showcase', { count: fleetUnits.length });

  return (
    <section
      id="fleet-showcase-section"
      aria-labelledby="fleet-showcase-title"
      className="border-b border-[#242C37] bg-[#0A0D11] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end pb-12 border-b border-[#242C37]">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-primary" />
              <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-primary">
                02. PURPOSE-BUILT EQUIPMENT
              </span>
            </div>
            <h2
              id="fleet-showcase-title"
              className="mt-3.5 sm:mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.94] [text-wrap:balance]"
            >
              <span>REAL MACHINERY.</span>
              <span className="block text-[#C5CAD4] mt-1 sm:mt-1.5">VERIFIED PAYLOADS.</span>
            </h2>
            <p className="mt-4 sm:mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#9DA3AF]">
              We don&apos;t sub out work or show up in personal passenger cars. A1 Services operates real, commercial-grade equipment built to tackle the heaviest jobsites in Pinellas County.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/equipment"
              className="group inline-flex items-center gap-2.5 font-display text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#D0D4DC] hover:text-white transition-colors pb-1 border-b border-[#303846] hover:border-primary"
            >
              <span>INSPECT COMPLETE FLEET SPECS</span>
              <ArrowRight className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </div>

        {/* 2 Marquee Vehicle Units */}
        <div className="mt-12 grid gap-10 lg:gap-12">
          {fleetUnits.map((unit) => (
            <div
              key={unit.id}
              className="relative grid items-center gap-8 border border-[#242C37] bg-[#12161D] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 rounded-[2px]"
            >
              {/* Precision Top Red Accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />

              {/* Vehicle Photography */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#2A3340] bg-[#07090C] rounded-[2px]">
                  <img
                    src={unit.image}
                    alt={unit.name}
                    className="h-full w-full object-cover cinematic-img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Specs & Capabilities */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  {/* Clean Editorial Kicker (No floating pill overlay) */}
                  <span className="font-mono text-xs tracking-[0.18em] text-primary font-bold uppercase">
                    {unit.tag}
                  </span>

                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-black uppercase tracking-[-0.01em] text-[#F4F4F2] leading-[1.05] [text-wrap:balance]">
                    {unit.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#A8B0BE] font-semibold tracking-[0.08em] uppercase leading-normal">
                    {unit.subtitle}
                  </p>

                  {/* 4-Spec Grid with Tabular Numerals */}
                  <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[#202732] py-4">
                    {unit.specs.map((s) => (
                      <div key={s.label}>
                        <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#707B8C] leading-none">
                          {s.label}
                        </p>
                        <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wide text-white mt-1 tabular-nums">
                          {s.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Operational Highlights */}
                  <ul className="mt-5 space-y-2">
                    {unit.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-[#A8B0BE]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Action: Single Clear Primary Action + Quiet Call Affordance */}
                <div className="mt-6 pt-4 border-t border-[#202732] flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className={cn(buttonVariants({ variant: 'default', size: 'sm' }), 'gap-2')}
                  >
                    <span>SCHEDULE THIS RIG</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <a
                    href={siteConfig.phoneHref}
                    className="font-mono text-xs uppercase tracking-[0.14em] text-[#A8B0BE] hover:text-white transition-colors tabular-nums"
                  >
                    OR CALL DIRECT: <span className="text-white font-bold">{siteConfig.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
