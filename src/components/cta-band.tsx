/**
 * Commercial CTA Band Component
 *
 * Implements the closing conversion banner for A1 Services:
 * - Visual Hierarchy Role: PEAK 3 (High-Impact Action Finale).
 * - Primary Notice: Commanding display headline "YOU CALL, WE HAUL. RAPID MOBILIZATION."
 * - Secondary Notice: Dominant high-contrast primary CTA button "REQUEST A FREE QUOTE" with directional arrow.
 * - Supporting Elements: Immediate direct dispatch telephone contact ("CALL 727-666-4133") and Pinellas County service reassurance.
 * - Anti-Slop & Reductions: Generous spacing (py-20 lg:py-24), clean hairline steel borders, and restrained red accent edge.
 *
 * Use Cases:
 * 1. Final conversion prompt for visitors who scrolled through services and equipment specs.
 * 2. Mobile and desktop immediate dispatch trigger.
 */

import { Phone, ArrowRight } from 'lucide-react';
import { Link } from '@/src/lib/router';
import { buttonVariants } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';
import { siteConfig } from '@/src/lib/site-config';

/**
 * CtaBand renders the persistent commercial conversion banner.
 *
 * @returns {JSX.Element} The rendered CTA band.
 */
export function CtaBand() {
  console.info('[CtaBand] Rendering commercial conversion banner');

  return (
    <section
      id="cta-band"
      aria-label="Dispatch Call to Action"
      className="relative border-y border-[#262D38] bg-[#0E1217] overflow-hidden py-20 lg:py-24"
    >
      {/* Precision Top Red Accent Hairline */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-[#E5181B] to-primary" />

      {/* Subtle Technical Grid Lines */}
      <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none" aria-hidden="true" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:px-8 lg:text-left">
        <div className="max-w-2xl">
          <div className="mb-2.5 flex items-center justify-center gap-2 lg:justify-start">
            <span className="size-1.5 bg-primary inline-block" />
            <span className="font-mono text-xs uppercase tracking-[0.20em] text-primary font-bold">
              COMMERCIAL FLEET DISPATCH • PINELLAS COUNTY
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.015em] uppercase text-white leading-[0.94] [text-wrap:balance]">
            <span>{siteConfig.tagline}.</span>
            <span className="block text-[#C5CAD4] mt-1 sm:mt-1.5">RAPID MOBILIZATION.</span>
          </h2>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#9DA3AF] max-w-xl leading-relaxed">
            Heavy-duty dump trailer delivery, complete property cleanouts, and skid steer site work. Upfront quotes, verified payload ratings, and direct dispatch across Tampa Bay.
          </p>
        </div>

        <div className="flex flex-col gap-3.5 sm:flex-row shrink-0 w-full sm:w-auto">
          <Link
            id="cta-band-request-quote"
            href="/contact"
            className={cn(buttonVariants({ variant: 'default', size: 'lg' }), 'gap-2 px-8 h-13 w-full sm:w-auto text-sm tracking-[0.16em] font-extrabold')}
          >
            <span>REQUEST A FREE QUOTE</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <a
            id="cta-band-phone"
            href={siteConfig.phoneHref}
            className={cn(buttonVariants({ variant: 'secondary', size: 'lg' }), 'gap-2.5 px-7 h-13 w-full sm:w-auto text-sm tracking-[0.12em]')}
          >
            <Phone className="h-4 w-4 text-primary" />
            <span className="font-mono tabular-nums font-bold">CALL {siteConfig.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
