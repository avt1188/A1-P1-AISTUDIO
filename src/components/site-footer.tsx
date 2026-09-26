/**
 * Site Footer Component
 *
 * Implements the industrial commercial footer:
 * - Direct dispatch contact information and operating hours
 * - Verified service area statement (Pinellas County & Greater Tampa Bay)
 * - Clean navigation and resources hierarchy
 * - No ornamental status tickers or artificial telemetry
 */

import { Mail, MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import { Link } from '@/src/lib/router';
import { FacebookIcon, InstagramIcon } from '@/src/components/social-icons';
import { navLinks, secondaryLinks, siteConfig } from '@/src/lib/site-config';

/**
 * SiteFooter renders the persistent footer across all pages.
 *
 * @returns {JSX.Element} The rendered footer.
 */
export function SiteFooter() {
  console.info('[SiteFooter] Rendering commercial footer');

  return (
    <footer className="border-t border-[#202732] bg-[#06080A] text-[#F4F4F2]">
      {/* Top Red Hairline Accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-primary via-[#8F0B0D] to-transparent" />

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        
        {/* Column 1: Brand & Credentials (4 cols) */}
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3 transition-opacity hover:opacity-90">
            <img
              src={siteConfig.logo || '/images/a1-services-logo.png'}
              alt={`${siteConfig.name} logo`}
              className="h-12 w-auto object-contain"
            />
            <span className="font-display text-xl font-black uppercase tracking-wider text-white">
              A1 SERVICES
            </span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9DA3AF]">
            <span className="font-semibold text-white">{siteConfig.tagline}.</span> Heavy-duty dump trailer delivery, full property cleanouts, skid steer land grading, and emergency hurricane response in Pinellas County.
          </p>

          <div className="mt-5 flex items-center gap-2 font-mono-spec text-xs uppercase tracking-wider text-[#7A8494]">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
            <span>Fully Licensed &amp; Insured Commercial Fleet</span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={siteConfig.social.facebook}
              aria-label="Facebook"
              className="inline-flex size-9 items-center justify-center border border-[#2A313C] bg-[#11141A] text-[#9DA3AF] transition-colors hover:border-primary hover:text-primary rounded-[2px]"
            >
              <FacebookIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.social.instagram}
              aria-label="Instagram"
              className="inline-flex size-9 items-center justify-center border border-[#2A313C] bg-[#11141A] text-[#9DA3AF] transition-colors hover:border-primary hover:text-primary rounded-[2px]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links (2 cols) */}
        <div className="lg:col-span-2">
          <h3 className="font-display text-xs font-bold tracking-[0.22em] uppercase text-white leading-none">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-display text-xs tracking-[0.14em] uppercase text-[#9DA3AF] transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {secondaryLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-display text-xs tracking-[0.14em] uppercase text-[#7A8494] transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Dispatch & Contact (3 cols) */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-xs font-bold tracking-[0.22em] uppercase text-white leading-none">
            Dispatch Lines
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm text-[#9DA3AF]">
            <li>
              <a
                href={siteConfig.phoneHref}
                className="group flex items-start gap-3 transition-colors hover:text-white"
              >
                <span className="flex size-7 shrink-0 items-center justify-center border border-[#2A313C] bg-[#11141A] text-primary transition-colors group-hover:border-primary rounded-[2px]">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                <div>
                  <span className="block font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[#707B8C]">
                    DIRECT LINE / TEXT
                  </span>
                  <span className="font-mono-spec text-sm font-bold tracking-normal tabular-nums text-white group-hover:text-primary transition-colors">
                    {siteConfig.phone}
                  </span>
                </div>
              </a>
            </li>

            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-start gap-3 transition-colors hover:text-white"
              >
                <span className="flex size-7 shrink-0 items-center justify-center border border-[#2A313C] bg-[#11141A] text-primary transition-colors group-hover:border-primary rounded-[2px]">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <div>
                  <span className="block font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[#707B8C]">
                    EMAIL DISPATCH
                  </span>
                  <span className="text-xs font-mono text-[#C0C6D2] group-hover:text-primary transition-colors">
                    {siteConfig.email}
                  </span>
                </div>
              </a>
            </li>

            <li className="flex items-start gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center border border-[#2A313C] bg-[#11141A] text-primary rounded-[2px]">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <div>
                <span className="block font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[#707B8C]">
                  SERVICE REGION
                </span>
                <span className="text-xs text-[#C0C6D2]">Pinellas County &amp; Tampa Bay, FL</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Column 4: Hours & Emergency (3 cols) */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-xs font-bold tracking-[0.22em] uppercase text-white leading-none">
            Operational Hours
          </h3>
          <ul className="mt-4 space-y-2 text-xs text-[#9DA3AF]">
            {siteConfig.hours.map((h) => (
              <li
                key={h.day}
                className="flex items-center justify-between gap-4 border-b border-[#181E26] pb-2"
              >
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3 w-3 text-primary shrink-0" />
                  <span className="font-display font-bold uppercase tracking-[0.04em] text-white">
                    {h.day}
                  </span>
                </span>
                <span className="font-mono text-[#A0A8B6] tabular-nums">
                  {h.time}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 border border-[#242C37] bg-[#10141A] p-3.5 rounded-[2px]">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs uppercase tracking-[0.14em] text-primary font-bold">
                24/7 Storm Response
              </span>
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
            </div>
            <p className="mt-1 text-[0.72rem] leading-relaxed text-[#8A93A2]">
              Emergency post-storm debris clearing &amp; fallen tree removal available across Tampa Bay.
            </p>
          </div>
        </div>

      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#1C222B] bg-[#040507]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-[#7A8494] sm:flex-row sm:px-6 lg:px-8">
          <p className="font-mono text-[0.72rem] tracking-[0.08em] uppercase tabular-nums">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="size-1.5 bg-primary rounded-full inline-block" />
            <span className="font-display tracking-[0.14em] uppercase text-[#A0A8B6]">
              {siteConfig.serviceArea}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
