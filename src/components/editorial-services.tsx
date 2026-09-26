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

        {/* 4 COMMERCIAL SERVICE PANELS */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 xl:gap-6">
          {services.map((service, index) => {
            const serviceNumber = service.number || `0${index + 1}`;
            const meta = serviceSpecs[service.slug] || {
              specs: 'COMMERCIAL GRADE • ON-DEMAND DISPATCH',
              icon: Truck,
            };

            return (
              <Link
                key={service.slug}
                id={`editorial-service-panel-${service.slug}`}
                href={`/services#${service.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden border border-[#242C37] bg-[#10141A] min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] p-6 sm:p-7 transition-all duration-300 hover:border-[#3D4756] rounded-[2px]"
              >
                {/* 1. Photographic Asset with Measured Scrim */}
                <div className="absolute inset-0 z-0 h-full w-full overflow-hidden bg-[#0A0D11]">
                  <img
                    src={service.image}
                    alt={`${service.title} - A1 Services`}
                    className={cn(
                      'h-full w-full object-cover cinematic-img',
                      shouldReduceMotion
                        ? 'scale-100'
                        : 'transition-transform duration-700 ease-out group-hover:scale-[1.03]',
                    )}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* 2. Measured Dark Overlays for WCAG AA Contrast */}
                <div
                  className="absolute inset-0 z-1 pointer-events-none bg-[#07090C]/75 transition-colors duration-400 group-hover:bg-[#07090C]/60"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 z-1 pointer-events-none bg-gradient-to-t from-[#07090C] via-[#07090C]/85 via-50% to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="absolute top-0 inset-x-0 h-28 z-1 pointer-events-none bg-gradient-to-b from-[#07090C]/90 via-[#07090C]/40 to-transparent"
                  aria-hidden="true"
                />

                {/* Precision Red Accent Line on Hover */}
                <div
                  className="absolute top-0 inset-x-0 h-[2px] z-10 bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                {/* 3. Panel Header: Number & Clean Unboxed Tag (No Pills) */}
                <div className="relative z-10 flex items-start justify-between">
                  <span className="font-mono-spec text-2xl font-bold tracking-tight text-[#8A93A2] tabular-nums transition-colors duration-300 group-hover:text-primary">
                    {serviceNumber}
                  </span>

                  <span className="font-mono text-[0.68rem] font-bold tracking-[0.18em] text-[#A8B0BE] uppercase">
                    {service.tag || 'EQUIPMENT'}
                  </span>
                </div>

                {/* 4. Panel Footer: Animated Red Accent, Title, Specs, Action */}
                <div className="relative z-10 pt-16">
                  {/* Subtle red accent tick */}
                  <div
                    className={cn(
                      'h-[2px] bg-primary transition-all duration-300 ease-out',
                      shouldReduceMotion
                        ? 'w-10'
                        : 'w-8 group-hover:w-16 group-hover:bg-[#E5181B] group-hover:shadow-[0_0_10px_rgba(200,16,18,0.7)]',
                    )}
                    aria-hidden="true"
                  />

                  {/* Title */}
                  <h3
                    className={cn(
                      'mt-4 font-display text-2xl sm:text-[1.75rem] font-black uppercase tracking-[-0.01em] text-[#F4F4F2] leading-[1.05] [text-wrap:balance]',
                      shouldReduceMotion
                        ? ''
                        : 'transition-transform duration-200 ease-out group-hover:translate-x-1',
                    )}
                  >
                    {service.title}
                  </h3>

                  {/* Technical Spec Tagline */}
                  <p className="mt-2 font-mono text-[0.68rem] text-primary tracking-[0.12em] uppercase font-semibold leading-normal">
                    {meta.specs}
                  </p>

                  {/* Short Description */}
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#9DA3AF] transition-colors duration-200 group-hover:text-[#D4D8E2]">
                    {service.short}
                  </p>

                  {/* Action Link Footer */}
                  <div className="mt-6 pt-3.5 border-t border-white/10 flex items-center justify-between">
                    <span className="font-display text-xs font-bold tracking-[0.14em] uppercase text-[#D0D4DC] group-hover:text-white transition-colors">
                      VIEW SPECIFICATIONS
                    </span>

                    <div className="flex size-7 items-center justify-center border border-[#303846] bg-[#12161D] transition-all duration-200 group-hover:border-primary group-hover:bg-primary rounded-[2px]">
                      <ArrowRight
                        className={cn(
                          'h-3.5 w-3.5 text-primary transition-all duration-200 group-hover:text-white',
                          shouldReduceMotion ? '' : 'group-hover:translate-x-0.5',
                        )}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
