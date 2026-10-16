/**
 * Equipment Page Component
 *
 * Commercial Fleet & Machinery Specification Sheet:
 * - Lead Rig: White Chevrolet Silverado 1500 with black rims
 * - Primary Hauler: 7×14 ft Army Green Hydraulic Dump Trailer (14,000 lb GVWR, dual 7k axles)
 * - Earthmoving Unit: Rubber Track Skid Steer with hydraulic root grapple & tooth bucket
 * - Roll-Off Delivery Rigs with driveway timber protection pads
 * - Engineered specifications, payload tables, and direct dispatch links
 */

import { Truck, ShieldCheck, Wrench, ArrowRight, CheckCircle2, Scale } from 'lucide-react';
import { PageHero } from '@/src/components/page-hero';
import { CtaBand } from '@/src/components/cta-band';
import { buttonVariants } from '@/src/components/ui/button';
import { Link } from '@/src/lib/router';
import { cn } from '@/src/lib/utils';
import { siteConfig } from '@/src/lib/site-config';

interface EquipmentUnit {
  id: string;
  unitCode: string;
  name: string;
  category: string;
  image: string;
  description: string;
  specs: { label: string; value: string }[];
  applications: string[];
}

const equipmentUnits: EquipmentUnit[] = [
  {
    id: 'dump-trailer',
    unitCode: 'UNIT 01',
    name: '7×14 ft Army Green Hydraulic Dump Trailer',
    category: 'Heavy Demolition & Bulk Hauling',
    image: '/images/a1-cinematic-hero.jpg',
    description:
      'Our primary heavy hauler featuring a heavy-duty hydraulic scissor hoist, dual 7,000-lb Dexter axles, and a 14,000-lb GVWR rating. Equipped with heavy 10-gauge steel flooring, double barn doors with spreader gate, and integrated ramps for loading equipment or dense demolition waste.',
    specs: [
      { label: 'GVWR Rating', value: '14,000 lbs (Dual 7,000 lb Axles)' },
      { label: 'Payload Capacity', value: '10,000+ lbs Net Hauling Payload' },
      { label: 'Deck Dimensions', value: '7 ft Width × 14 ft Length × 24 in Sides' },
      { label: 'Hydraulic Hoist', value: 'Electric Power-Up / Power-Down Scissor' },
      { label: 'Safety Protection', value: 'Driveway Timber Pads Included' },
      { label: 'Tarp System', value: 'Integrated Commercial Mesh Roll-Tarp' },
    ],
    applications: [
      'Concrete slabs, brick pavers, tile, and asphalt removal',
      'Roofing tear-offs, plywood decking, and construction demolition',
      'Full residential estate, garage, and foreclosure cleanouts',
      'Bulk dirt, crushed stone, topsoil, and landscape fill',
    ],
  },
  {
    id: 'chevy-silverado',
    unitCode: 'UNIT 02',
    name: 'White Chevrolet Silverado 1500 Fleet Hauler',
    category: 'Primary Commercial Power Unit',
    image: '/images/a1-fleet-hero.jpg',
    description:
      'High-performance commercial Chevrolet Silverado 1500 featuring a high-torque V8 powertrain, custom black heavy-duty rims, commercial Class V towing hitch, and integrated electric trailer brake controller. Designed for rapid emergency dispatch across Pinellas County and tight residential maneuverability.',
    specs: [
      { label: 'Exterior Paint', value: 'Fleet Commercial White' },
      { label: 'Wheel Package', value: 'Custom Black High-Load Rims' },
      { label: 'Towing Rating', value: '13,300 lbs Max Rated Towing' },
      { label: 'Drivetrain', value: '4WD Heavy Mechanical Locking' },
      { label: 'Hitch Hardware', value: 'Class V Weight-Distributing Hitch' },
      { label: 'Safety Equipment', value: 'DOT Strobe Lighting & Commercial Tie-Downs' },
    ],
    applications: [
      'Rapid residential and contractor dispatch across Pinellas County',
      '24/7 post-hurricane emergency recovery and structural debris clearing',
      'Tight urban and residential driveway trailer spotting',
      'Equipment transport and multi-site haul-away logistics',
    ],
  },
  {
    id: 'skid-steer',
    unitCode: 'UNIT 03',
    name: 'Compact Rubber Track Loader / Skid Steer',
    category: 'Earthmoving & Land Clearing',
    image: '/images/service-skid-steer.png',
    description:
      'High-torque compact track loader engineered for heavy lot clearing, rough grading, and debris handling. Non-marking rubber tracks distribute machine weight to protect finished turf and driveway edges while delivering commercial breakout force.',
    specs: [
      { label: 'Machine Weight', value: '8,200 lbs Operating Weight' },
      { label: 'Tipping Load', value: '5,500 lbs Rated Tip Capacity' },
      { label: 'Ground Pressure', value: 'Low PSI Rubber Track Footprint' },
      { label: 'Hydraulic Flow', value: 'High-Flow Auxiliary Circuit' },
      { label: 'Primary Attachments', value: 'Root Grapple & Tooth Grading Bucket' },
      { label: 'Operator Status', value: 'Certified Heavy Equipment Specialist' },
    ],
    applications: [
      'Overgrown lot clearing, brush eradication, and tree stump extraction',
      'Site grading, swale drainage contouring, and sub-base prep',
      'Concrete footing breakup and heavy debris trailer loading',
      'Contractor site preparation and landscaping backfill',
    ],
  },
  {
    id: 'roll-off-rigs',
    unitCode: 'UNIT 04',
    name: 'Roll-Off Delivery Rigs & Containers',
    category: 'Containerized Waste Management',
    image: '/images/hero-dumpster-delivery.png',
    description:
      'Commercial hook-lift and cable delivery trucks designed for millimeter-precise roll-off dumpster drop-offs. Every container delivery includes driveway protection timber runners beneath the rollers to eliminate surface friction.',
    specs: [
      { label: 'Container Sizes', value: '15 & 20-Yard Heavy-Duty Steel Boxes' },
      { label: 'Deployment Method', value: 'Precision Hydraulic Hook-Lift' },
      { label: 'Surface Protection', value: 'Pre-Laid 2×10 Timber Runner Boards' },
      { label: 'Delivery Schedule', value: 'Same-Day & Next-Day Availability' },
      { label: 'Rental Terms', value: 'Daily, Weekend & Contractor Weekly' },
      { label: 'Disposal Route', value: 'Licensed Pinellas County Transfer Centers' },
    ],
    applications: [
      'Home renovation, kitchen & bathroom remodeling debris',
      'Commercial retail tenant clearouts and office refits',
      'Roofing tear-off projects and drywall disposal',
      'Multi-day residential decluttering and yard overhaul',
    ],
  },
];

/**
 * EquipmentPage renders the comprehensive fleet equipment catalog.
 *
 * @returns {JSX.Element} The rendered equipment page.
 */
export function EquipmentPage() {
  console.info('[EquipmentPage] Rendering commercial equipment specifications');

  return (
    <>
      <PageHero
        eyebrow="02. FLEET &amp; MACHINERY"
        title="Commercial Fleet & Specifications"
        description="A1 Services deploys commercial-grade Chevrolet trucks, 14,000-lb hydraulic dump trailers, and rubber track loaders engineered for heavy jobsites across Pinellas County."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-16 lg:space-y-20">
          {equipmentUnits.map((item, idx) => (
            <article
              key={item.id}
              id={item.id}
              className="scroll-mt-28 grid items-center gap-8 lg:grid-cols-12 lg:gap-14 border-t border-[#202732] pt-14 first:border-0 first:pt-0"
            >
              {/* Machine Image (Asymmetric Alternating Rhythm) */}
              <div className={cn('lg:col-span-6', idx % 2 === 1 ? 'lg:order-2' : '')}>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#2A3340] bg-[#07090C] rounded-[2px]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover cinematic-img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-[#8A93A2] bg-black/80 px-3 py-1.5 backdrop-blur-sm">
                    <span className="text-primary font-bold uppercase tracking-wider">{item.category}</span>
                    <span className="tracking-widest uppercase">{item.unitCode}</span>
                  </div>
                </div>
              </div>

              {/* Specifications & Data */}
              <div className={cn('lg:col-span-6', idx % 2 === 1 ? 'lg:order-1' : '')}>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs tracking-[0.20em] uppercase text-primary font-bold tabular-nums">
                    {item.unitCode}
                  </span>
                  <span className="text-[#3E4756]">•</span>
                  <span className="font-display text-xs tracking-[0.14em] uppercase text-[#8A93A2]">
                    COMMERCIAL ASSET
                  </span>
                </div>

                <h2 className="font-display mt-2 text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-[-0.01em] text-[#F4F4F2] leading-tight [text-wrap:balance]">
                  {item.name}
                </h2>

                <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#9DA3AF]">
                  {item.description}
                </p>

                {/* 6-Spec Technical Grid */}
                <div className="mt-5 border-t border-[#1E2530] pt-4">
                  <h3 className="font-display text-xs font-bold tracking-[0.16em] uppercase text-white mb-2.5 leading-none">
                    Technical Specifications
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {item.specs.map((s) => (
                      <div key={s.label} className="border border-[#1E2530] bg-[#0A0D11] p-2.5 rounded-[2px]">
                        <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[#707B8C] leading-none">
                          {s.label}
                        </p>
                        <p className="font-mono text-xs font-bold text-white mt-1 tabular-nums">
                          {s.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Practical Applications */}
                <div className="mt-5 border-t border-[#1E2530] pt-4">
                  <h3 className="font-display text-xs font-bold tracking-[0.16em] uppercase text-white mb-2.5 leading-none">
                    Operational Applications
                  </h3>
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {item.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2 font-sans text-xs text-[#A8B0BE] leading-relaxed">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="mt-6 pt-4 border-t border-[#1E2530] flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className={cn(buttonVariants({ variant: 'default', size: 'sm' }))}
                  >
                    <span>RESERVE THIS RIG</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={siteConfig.phoneHref}
                    className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }))}
                  >
                    <span className="font-mono tabular-nums">CALL DISPATCH {siteConfig.phone}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Fleet Standards Banner */}
      <section className="border-t border-[#242C37] bg-[#080A0D] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-[#242C37] bg-[#10141A] p-6 rounded-[2px]">
              <ShieldCheck className="h-7 w-7 text-primary" />
              <h3 className="font-display mt-3 text-lg font-bold uppercase tracking-wide text-white">
                Commercial Insurance
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9DA3AF]">
                Every vehicle, trailer, and operator carries full commercial liability and equipment insurance. Certificates provided to commercial contractors on request.
              </p>
            </div>

            <div className="border border-[#242C37] bg-[#10141A] p-6 rounded-[2px]">
              <Truck className="h-7 w-7 text-primary" />
              <h3 className="font-display mt-3 text-lg font-bold uppercase tracking-wide text-white">
                Same-Day Mobilization
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9DA3AF]">
                Our fleet is centrally staged in Pinellas County for rapid dispatch across St. Petersburg, Clearwater, Largo, Dunedin, and surrounding barrier islands.
              </p>
            </div>

            <div className="border border-[#242C37] bg-[#10141A] p-6 rounded-[2px]">
              <Wrench className="h-7 w-7 text-primary" />
              <h3 className="font-display mt-3 text-lg font-bold uppercase tracking-wide text-white">
                Driveway Protection
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9DA3AF]">
                Heavy 2×10 wood planks are deployed under every trailer wheel and jack stand on residential pavers, stamped concrete, and asphalt.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
