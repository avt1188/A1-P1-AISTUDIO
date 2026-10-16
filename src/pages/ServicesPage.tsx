/**
 * Services Page Component
 *
 * Detailed commercial service capabilities for A1 Services:
 * - 01. Hauling & Dump Trailer Rental (14,000 lb GVWR, dual 7k axles, driveway-safe)
 * - 02. Debris & Full Property Cleanouts (residential & commercial crews)
 * - 03. Tree & Lot Clearing (compact track loader / skid steer site work)
 * - 04. Emergency Storm & Hurricane Debris Recovery (24/7 disaster response)
 */

import { useEffect } from 'react';
import { CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import { PageHero } from '@/src/components/page-hero';
import { CtaBand } from '@/src/components/cta-band';
import { buttonVariants } from '@/src/components/ui/button';
import { Link } from '@/src/lib/router';
import { services } from '@/src/lib/content';
import { cn } from '@/src/lib/utils';
import { siteConfig } from '@/src/lib/site-config';

interface ServiceDetail {
  slug: string;
  specs: { label: string; value: string }[];
  idealFor: string[];
}

const serviceDetails: Record<string, ServiceDetail> = {
  'hauling-rental': {
    slug: 'hauling-rental',
    specs: [
      { label: 'Trailer Capacity', value: '14,000 lbs GVWR / 10,000+ lbs Payload' },
      { label: 'Box Dimensions', value: '7 ft × 14 ft × 24 in Heavy Steel' },
      { label: 'Surface Protection', value: 'Driveway Timber Runner Boards Included' },
      { label: 'Dispatch Timeline', value: 'Same-Day & Scheduled Delivery' },
    ],
    idealFor: [
      'Roofing tear-offs and shingle disposal',
      'Kitchen, bath & whole-home renovation debris',
      'Tile, pavers, concrete chunks, and brick demolition',
      'Contractor jobsite staging and waste haul-away',
    ],
  },
  'debris-junk-removal': {
    slug: 'debris-junk-removal',
    specs: [
      { label: 'Crew Size', value: '2 to 4 Professional Loaders' },
      { label: 'Equipment Included', value: 'Commercial Dollies, Ramps, Straps & Hand Trucks' },
      { label: 'Disposal Route', value: 'Pinellas Transfer Stations & Donation Priority' },
      { label: 'Labor Policy', value: 'All Lifting, Staging & Sweeping Included' },
    ],
    idealFor: [
      'Foreclosures, estate liquidations, and tenant cleanouts',
      'Bulky furniture, sofas, mattresses, and scrap metal',
      'Garage, attic, storage unit, and warehouse decluttering',
      'Commercial office furniture and retail fixtures',
    ],
  },
  'tree-lot-clearing': {
    slug: 'tree-lot-clearing',
    specs: [
      { label: 'Primary Machine', value: 'Compact Rubber Track Loader / Skid Steer' },
      { label: 'Ground Footprint', value: 'Low PSI Turf-Friendly Rubber Tracks' },
      { label: 'Tool Attachments', value: 'Hydraulic Root Grapple & Grading Bucket' },
      { label: 'Operator Skill', value: 'Certified Heavy Equipment Operator' },
    ],
    idealFor: [
      'Overgrown brush, palmettos, and invasive tree removal',
      'Site clearing and pad preparation for new builds',
      'Rough & finish grading, swale drainage contouring',
      'Concrete footing removal and heavy dirt excavation',
    ],
  },
  'storm-cleanup': {
    slug: 'storm-cleanup',
    specs: [
      { label: 'Availability', value: '24/7 Rapid Disaster Dispatch' },
      { label: 'Coverage Area', value: 'Pinellas County & Coastal Barrier Islands' },
      { label: 'Hauling Rigs', value: 'Heavy Dump Trailers & Grapple Loaders' },
      { label: 'Insurance Status', value: 'Fully Insured for Emergency Operations' },
    ],
    idealFor: [
      'Fallen hurricane branches, limbs, and uprooted trees',
      'Water-damaged drywall, carpets, and soaked furniture',
      'Structural storm debris and displaced building materials',
      'Commercial parking lot and access road clearance',
    ],
  },
};

/**
 * ServicesPage renders the detailed catalog of all A1 Services operations.
 *
 * @returns {JSX.Element} The rendered services page.
 */
export function ServicesPage() {
  console.info('[ServicesPage] Rendering detailed services page');

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  return (
    <>
      <PageHero
        eyebrow="01. COMMERCIAL CAPABILITIES"
        title="Fleet Services &amp; Capabilities"
        description="Heavy-duty dump trailer delivery, complete property cleanouts, skid steer land grading, and emergency hurricane response across Pinellas County."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-16 lg:gap-24">
          {services.map((service, i) => {
            const detail = serviceDetails[service.slug] || {
              specs: [],
              idealFor: [],
            };

            return (
              <section
                key={service.slug}
                id={service.slug}
                className="relative scroll-mt-28 grid items-center gap-8 lg:grid-cols-12 lg:gap-12 border-t border-[#242C37] pt-12 first:border-0 first:pt-0"
              >
                {/* Backwards-compatibility anchors */}
                {service.altSlugs?.map((alt) => (
                  <span key={alt} id={alt} className="absolute -top-28" aria-hidden="true" />
                ))}

                {/* Service Image */}
                <div className={cn('lg:col-span-6', i % 2 === 1 ? 'lg:order-2' : '')}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#2A3340] bg-[#0A0D11] rounded-[2px]">
                    <img
                      src={service.image || '/placeholder.svg'}
                      alt={service.title}
                      className="h-full w-full object-cover cinematic-img"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-[#8A93A2] bg-black/80 px-3 py-1.5 backdrop-blur-sm">
                      <span className="text-primary font-bold uppercase tracking-wider">{service.tag || 'COMMERCIAL SPEC'}</span>
                      <span className="tracking-widest uppercase">DISPATCH READY</span>
                    </div>
                  </div>
                </div>

                {/* Service Specs & Prose */}
                <div className={cn('lg:col-span-6', i % 2 === 1 ? 'lg:order-1' : '')}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold tracking-[0.16em] text-primary tabular-nums">
                      {service.number || `0${i + 1}`}
                    </span>
                    <span className="text-[#363F4E]">•</span>
                    <span className="font-display text-xs tracking-[0.14em] uppercase text-[#8A93A2]">
                      VERIFIED SERVICE SPECIFICATION
                    </span>
                  </div>

                  <h2 className="font-display mt-2 text-3xl sm:text-4xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.96] [text-wrap:balance]">
                    {service.title}
                  </h2>

                  <p className="mt-3.5 max-w-xl font-sans text-base leading-relaxed text-[#9DA3AF]">
                    {service.description}
                  </p>

                  {/* 4-Spec Grid */}
                  {detail.specs.length > 0 && (
                    <div className="mt-5 grid grid-cols-2 gap-2 border-y border-[#1E2530] py-3.5">
                      {detail.specs.map((s) => (
                        <div key={s.label}>
                          <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[#707B8C]">
                            {s.label}
                          </p>
                          <p className="font-mono text-xs font-semibold text-white mt-0.5 tabular-nums">
                            {s.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Feature Checklist */}
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 font-sans text-xs text-[#C5CAD4] leading-relaxed">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Buttons */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href="/contact"
                      className={cn(buttonVariants({ variant: 'default', size: 'sm' }))}
                    >
                      <span>REQUEST QUOTE FOR THIS SERVICE</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={siteConfig.phoneHref}
                      className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }))}
                    >
                      <Phone className="h-3.5 w-3.5 text-primary" />
                      <span className="font-mono tabular-nums">{siteConfig.phone}</span>
                    </a>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <CtaBand />
    </>
  );
}
