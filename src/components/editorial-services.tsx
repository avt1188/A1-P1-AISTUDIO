/**
 * Editorial Services Component
 *
 * Implements the commercial capabilities catalog for A1 Services:
 * - Visual Hierarchy Role: PEAK 2 (Strong Visual Moment).
 * - Primary Notice: The 4 editorial service panels with bold chapter indices (01, 02, 03, 04)
 *   and uppercase service titles backed by commercial fleet photography.
 * - Secondary Notice: Section Header featuring the "01. COMMERCIAL CAPABILITIES" eyebrow
 *   and the commanding display headline "SERVICES BUILT / FOR HEAVY DEMAND."
 * - Supporting Elements: Clean technical specifications (GVWR, volume, crew size, response time)
 *   and concise capability summaries.
 * - Anti-Slop & Reductions: Replaced static pill badge around tags with clean unboxed text indicators
 *   in accordance with zero-pill metadata discipline.
 *
 * Use Cases:
 * 1. Contractors identifying dump trailer dimensions and payload limits for construction debris.
 * 2. Homeowners reviewing junk removal and emergency hurricane cleanup options.
 */

import { useReducedMotion } from 'motion/react';
import { ArrowRight, Truck, Trash2, Shovel, Zap } from 'lucide-react';
import { Link } from '@/src/lib/router';
import { services } from '@/src/lib/content';
import { cn } from '@/src/lib/utils';

// Service technical metadata
export const serviceSpecs: Record<string, { specs: string; icon: typeof Truck }> = {
  'hauling-rental': {
    specs: '14,000 LB GVWR • DUAL 7K AXLES • DRIVEWAY-SAFE',
    icon: Truck,
  },
  'debris-junk-removal': {
    specs: 'FULL 2-4 MAN CREW • ALL LABOUR INCLUDED • SAME-DAY',
    icon: Trash2,
  },
  'tree-lot-clearing': {
    specs: 'RUBBER TRACK SKID STEER • ROOT GRAPPLE • GRADING',
    icon: Shovel,
  },
  'storm-cleanup': {
    specs: '24/7 HURRICANE RESPONSE • FLOOD & LIMB HAUL-AWAY',
    icon: Zap,
  },
};

/**
 * EditorialServices renders the commercial capabilities showcase on the homepage.
 *
 * @returns {JSX.Element} The rendered services showcase.
 */
export function EditorialServices() {
  console.info('[EditorialServices] Rendering commercial services system', { count: services.length });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services-section"
      className="relative bg-[#070809] border-b border-[#242C37] py-20 sm:py-28 lg:py-32"
      aria-labelledby="editorial-services-heading"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER: Editorial pacing & condensed industrial typography */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end pb-12 sm:pb-16 border-b border-[#242C37]">
          <div className="max-w-2xl">
            {/* Editorial Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-primary" />
              <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-primary">
                01. COMMERCIAL CAPABILITIES
              </span>
            </div>

            {/* Large Condensed Heading */}
            <h2
              id="editorial-services-heading"
              className="mt-3.5 sm:mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.94] [text-wrap:balance]"
            >
              <span>SERVICES BUILT</span>
              <span className="block text-[#C5CAD4] mt-1 sm:mt-1.5">
                FOR HEAVY DEMAND.
              </span>
            </h2>

            {/* Prose constraint (55-70ch) */}
            <p className="mt-4 sm:mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#9DA3AF]">
              Heavy-duty dump trailer delivery, comprehensive property cleanouts, skid steer earthmoving, and emergency hurricane response engineered for Pinellas County homeowners, contractors, and commercial facilities.
            </p>
          </div>

          {/* Action Link */}
          <div className="shrink-0">
            <Link
              id="view-all-services-link"
              href="/services"
              className="group inline-flex items-center gap-3 font-display text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#D0D4DC] hover:text-white transition-colors pb-1 border-b border-[#303846] hover:border-primary"
            >
              <span>EXPLORE ALL SPECIFICATIONS</span>
              <ArrowRight className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </div>

        {/* ASYMMETRIC EDITORIAL SERVICE COMPOSITION: Master Feature + Editorial Ledger */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* 1. MASTER FLAGSHIP ANCHOR: Dumpster Rental & Heavy Hauling (7 Cols) */}
          {services[0] && (
            <div className="lg:col-span-7 flex flex-col justify-between border border-[#262E3B] bg-[#0E1217] rounded-[2px] overflow-hidden group">
              {/* Photographic Hero Asset */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#0A0D11]">
                <img
                  src={services[0].image}
                  alt={`${services[0].title} - A1 Services Commercial Fleet`}
                  className={cn(
                    'h-full w-full object-cover cinematic-img',
                    shouldReduceMotion
                      ? 'scale-100'
                      : 'transition-transform duration-700 ease-out group-hover:scale-[1.03]',
                  )}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0E1217] via-[#0E1217]/40 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                  <span className="text-primary font-bold tracking-[0.20em] uppercase">
                    FLAGSHIP FLEET SERVICE • {services[0].number || '01'}
                  </span>
                  <span className="text-[#8A93A2] tracking-[0.14em] uppercase tabular-nums">
                    14,000 LBS GVWR
                  </span>
                </div>
              </div>

              {/* Master Content Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.98] [text-wrap:balance]">
                    {services[0].title}
                  </h3>

                  <p className="mt-2 font-mono text-xs text-primary font-semibold tracking-[0.14em] uppercase">
                    {serviceSpecs[services[0].slug]?.specs || '14,000 LB GVWR • DUAL 7K AXLES • DRIVEWAY-SAFE'}
                  </p>

                  <p className="mt-4 font-sans text-sm sm:text-base leading-relaxed text-[#9DA3AF] max-w-xl">
                    {services[0].short}
                  </p>

                  {/* Operational Capabilities Checklist */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 border-y border-[#1E2530] py-4 text-xs text-[#C5CAD4] font-sans">
                    <div className="flex items-center gap-2">
                      <span className="size-1.5 bg-primary rounded-none" />
                      <span>Driveway Protection Timber Runners Pre-Laid</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="size-1.5 bg-primary rounded-none" />
                      <span>Commercial Electric Scissor Lift Hoist</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="size-1.5 bg-primary rounded-none" />
                      <span>14-Yard Capacity (Equivalent to 6-8 Truck Beds)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="size-1.5 bg-primary rounded-none" />
                      <span>Direct Dispatch across Pinellas County</span>
                    </div>
                  </div>
                </div>

                {/* Direct Action Link */}
                <div className="mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <Link
                    id={`editorial-service-panel-${services[0].slug}`}
                    href={`/services#${services[0].slug}`}
                    className="group/link inline-flex items-center gap-2.5 font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-white hover:text-primary transition-colors"
                  >
                    <span>VIEW TRAILER SPECIFICATIONS &amp; RENTAL TERMS</span>
                    <ArrowRight className="h-4 w-4 text-primary transition-transform duration-200 group-hover/link:translate-x-1.5" />
                  </Link>

                  <span className="font-mono text-xs text-[#707B8C] tracking-[0.10em] uppercase">
                    SAME-DAY AVAILABLE
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 2. SPECIALIZED OPERATIONS ROSTER: Services 02, 03, 04 (5 Cols Asymmetric Stack) */}
          <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-[#202732] border border-[#202732] bg-[#0A0D11] rounded-[2px] p-2 sm:p-4">
            {services.slice(1).map((service, idx) => {
              const serviceNumber = service.number || `0${idx + 2}`;
              const meta = serviceSpecs[service.slug] || {
                specs: 'COMMERCIAL GRADE • ON-DEMAND DISPATCH',
                icon: Truck,
              };

              return (
                <Link
                  key={service.slug}
                  id={`editorial-service-panel-${service.slug}`}
                  href={`/services#${service.slug}`}
                  className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 p-4 sm:p-5 transition-colors duration-200 hover:bg-[#12161E] rounded-[2px]"
                >
                  {/* Thumbnail Photographic Asset */}
                  <div className="relative aspect-[4/3] w-28 sm:w-32 shrink-0 overflow-hidden border border-[#262E3B] bg-[#060709] rounded-[2px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className={cn(
                        'h-full w-full object-cover cinematic-img',
                        shouldReduceMotion
                          ? ''
                          : 'transition-transform duration-500 ease-out group-hover:scale-105',
                      )}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-1.5 left-1.5 font-mono text-[0.65rem] font-bold text-white bg-black/80 px-1.5 py-0.5 tabular-nums">
                      {serviceNumber}
                    </div>
                  </div>

                  {/* Prose & Spec */}
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-[0.65rem] font-bold tracking-[0.18em] text-primary uppercase">
                      {service.tag || 'EQUIPMENT'}
                    </span>

                    <h4 className="mt-1 font-display text-lg sm:text-xl font-bold uppercase tracking-[-0.01em] text-[#F4F4F2] leading-snug group-hover:text-white transition-colors [text-wrap:balance]">
                      {service.title}
                    </h4>

                    <p className="mt-1 font-mono text-[0.65rem] text-[#8A93A2] tracking-[0.08em] uppercase">
                      {meta.specs}
                    </p>

                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#9DA3AF] line-clamp-2">
                      {service.short}
                    </p>
                  </div>

                  {/* Arrow Indicator */}
                  <div className="hidden sm:flex size-8 shrink-0 items-center justify-center border border-[#262E3B] bg-[#0E1217] transition-all duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-white rounded-[2px]">
                    <ArrowRight className="h-3.5 w-3.5 text-primary group-hover:text-white transition-colors" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
