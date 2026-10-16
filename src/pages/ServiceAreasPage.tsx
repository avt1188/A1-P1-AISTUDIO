/**
 * Service Areas Page Component
 *
 * Geographical dispatch breakdown for A1 Services:
 * - Zone 01: Pinellas County (Primary Dispatch Zone • Immediate Mobilization)
 * - Zone 02: Hillsborough County & Tampa Metro (Daily Contractor Dispatch)
 * - Zone 03: Pasco & Surrounding Counties (Scheduled Operations & Special Projects)
 */

import { MapPin, Phone, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHero } from '@/src/components/page-hero';
import { ServiceAreaMap } from '@/src/components/service-area-map';
import { CtaBand } from '@/src/components/cta-band';
import { buttonVariants } from '@/src/components/ui/button';
import { Link } from '@/src/lib/router';
import { cn } from '@/src/lib/utils';
import { siteConfig } from '@/src/lib/site-config';

const primaryRegions = [
  {
    name: 'Pinellas County (Primary Zone)',
    subtitle: 'Immediate & Same-Day Dispatch Available',
    cities: [
      'St. Petersburg',
      'Clearwater',
      'Largo',
      'Palm Harbor',
      'Pinellas Park',
      'Dunedin',
      'Tarpon Springs',
      'Safety Harbor',
      'Seminole',
      'Gulfport',
      'Oldsmar',
      'Madeira Beach',
    ],
    features: [
      'Fast hydraulic dump trailer delivery & swaps',
      'Residential driveway safety wood boards included',
      'Skid steer lot clearing & grading teams',
      'Full property estate & garage cleanouts',
    ],
  },
  {
    name: 'Hillsborough & Tampa Metro',
    subtitle: 'Daily Scheduled Runs & Contractor Fleet',
    cities: [
      'Tampa',
      'South Tampa',
      'Ybor City',
      'Westchase',
      'Carrollwood',
      'Town \'n\' Country',
      'Brandon',
      'Riverview',
      'Temple Terrace',
      'Plant City',
    ],
    features: [
      'Commercial construction dumpster placement',
      'Heavy concrete & asphalt demo hauling',
      'Land clearing and brush/tree removal',
      'Warehouse and commercial tenant clearouts',
    ],
  },
  {
    name: 'Pasco & Coastal Environs',
    subtitle: 'Flexible Regional Coverage & Acreage Work',
    cities: [
      'New Port Richey',
      'Trinity',
      'Holiday',
      'Land O\' Lakes',
      'Wesley Chapel',
      'Hudson',
      'Odessa',
      'Zephyrhills',
    ],
    features: [
      'Acreage clearing and rubber track loader grading',
      'Multi-container renovation rentals',
      'Storm debris & fallen hurricane tree removal',
      'Commercial contractor equipment operations',
    ],
  },
];

/**
 * ServiceAreasPage renders the geographical coverage breakdown.
 *
 * @returns {JSX.Element} The rendered service areas page.
 */
export function ServiceAreasPage() {
  console.info('[ServiceAreasPage] Rendering service areas and regional dispatch zones');

  return (
    <>
      <PageHero
        eyebrow="04. REGIONAL DISPATCH"
        title="Service Areas &amp; Coverage"
        description="Headquartered in Pinellas County with dedicated commercial rigs serving St. Petersburg, Clearwater, Tampa, and surrounding coastal communities."
      />

      {/* Interactive Technical Service Area Map Component */}
      <ServiceAreaMap />

      {/* Main Regional Dispatch Directory: Continuous Editorial Territory Ledger */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-[#1E2530]">
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <span className="size-1.5 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.20em] text-primary font-bold">
              TERRITORY DISPATCH DIRECTORY
            </span>
          </div>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-black uppercase tracking-[-0.01em] text-white">
            MUNICIPAL CAPABILITIES &amp; FLEET SPECIFICATIONS
          </h2>
        </div>

        <div className="border border-[#202732] bg-[#0A0D11] rounded-[2px] divide-y divide-[#202732]">
          {primaryRegions.map((region, idx) => (
            <div
              key={region.name}
              className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:bg-[#0E1217] transition-colors duration-200"
            >
              {/* Region Identity & Code (4 cols) */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  <span className="font-mono text-xs tracking-[0.20em] uppercase text-primary font-bold tabular-nums">
                    DISPATCH ZONE 0{idx + 1}
                  </span>
                </div>

                <h2 className="font-display mt-2 text-2xl sm:text-3xl font-black uppercase tracking-[-0.01em] text-[#F4F4F2] leading-tight [text-wrap:balance]">
                  {region.name}
                </h2>
                <p className="mt-1.5 font-mono text-xs font-semibold text-[#8A93A2] uppercase tracking-[0.08em] leading-normal">
                  {region.subtitle}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-mono text-white/80">
                  <span className="size-1.5 bg-primary" />
                  <span>REGULAR DAILY ROUTE &amp; EMERGENCY STAGING</span>
                </div>
              </div>

              {/* Municipalities List (4 cols) */}
              <div className="lg:col-span-4">
                <p className="font-display text-xs uppercase tracking-[0.16em] text-white font-bold mb-3 leading-none">
                  Municipalities &amp; Neighborhoods
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {region.cities.map((city) => (
                    <span
                      key={city}
                      className="border border-[#202732] bg-[#060709] px-2.5 py-1 text-xs text-[#C5CAD4] font-medium font-sans rounded-[2px]"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Capabilities (4 cols) */}
              <div className="lg:col-span-4">
                <p className="font-display text-xs uppercase tracking-[0.16em] text-white font-bold mb-3 leading-none">
                  Key Dispatch Services
                </p>
                <ul className="space-y-2">
                  {region.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 font-sans text-xs text-[#9DA3AF] leading-relaxed">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Unified Territory Dispatch Action Bar */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#202732] bg-[#0E1217] p-6 rounded-[2px]">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              NEED IMMEDIATE FLEET DISPATCH IN YOUR AREA?
            </p>
            <p className="font-sans text-xs text-[#8A93A2] mt-0.5">
              Rapid mobilization across all three Pinellas and Tampa Bay zones. Direct contact with owner-operators.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={siteConfig.phoneHref}
              className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }))}
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              <span className="font-mono tabular-nums">{siteConfig.phone}</span>
            </a>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: 'default', size: 'sm' }))}
            >
              <span>REQUEST TERRITORY QUOTE</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Direct Dispatch Guarantee Banner */}
      <section className="border-t border-[#242C37] bg-[#080A0D] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border border-[#242C37] bg-[#10141A] p-8 lg:flex lg:items-center lg:justify-between rounded-[2px]">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-primary font-bold">
                  DIRECT DISPATCH GUARANTEE
                </span>
              </div>
              <h3 className="font-display mt-2.5 text-2xl sm:text-3xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[1.05] [text-wrap:balance]">
                NOT SURE IF YOUR JOBSITE IS IN RANGE?
              </h3>
              <p className="mt-2.5 font-sans text-sm text-[#9DA3AF] leading-relaxed max-w-xl">
                We frequently accommodate commercial contracts, demolition hauls, and disaster cleanup outside our primary radius. Call dispatch directly for real-time fleet availability.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0">
              <a
                href={siteConfig.phoneHref}
                className={cn(buttonVariants({ variant: 'secondary', size: 'lg' }))}
              >
                <Phone className="h-4 w-4 text-primary" />
                <span className="font-mono tabular-nums">CALL {siteConfig.phone}</span>
              </a>
              <Link
                href="/contact"
                className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
              >
                REQUEST A FREE QUOTE
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
