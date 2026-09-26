/**
 * Contact Page Component
 *
 * Direct dispatch and quote request portal for A1 Services:
 * - Direct dispatch phone line & email communication
 * - Verified operational hours and Pinellas County service area
 * - High-conversion industrial quote request form
 */

import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/src/components/page-hero';
import { ContactForm } from '@/src/components/contact-form';
import { siteConfig } from '@/src/lib/site-config';

/**
 * ContactPage renders the primary communication and dispatch page.
 *
 * @returns {JSX.Element} The rendered contact page.
 */
export function ContactPage() {
  console.info('[ContactPage] Rendering commercial contact and dispatch page');

  return (
    <>
      <PageHero
        eyebrow="05. DIRECT DISPATCH"
        title="Request a Free Quote"
        description="Detail your project specifications for instant operator response. Same-day commercial hauling and dump trailer drops available across Pinellas County."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Direct Dispatch Details (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-[2px] w-5 bg-primary" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-primary font-bold">
                COMMUNICATION LINES
              </span>
            </div>

            <h2 className="font-display mt-2 text-3xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.96] [text-wrap:balance]">
              OPERATOR ACCESS
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[#9DA3AF] max-w-md">
              Reach our local dispatch team directly. We answer calls, respond to texts, and review contractor specifications without delays.
            </p>

            <ul className="mt-8 space-y-6">
              <li className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2A313C] bg-[#12161D] text-primary rounded-[2px]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[#707B8C]">
                    DIRECT LINE / SMS TEXT
                  </p>
                  <a
                    href={siteConfig.phoneHref}
                    className="font-mono text-base font-bold text-white hover:text-primary transition-colors mt-0.5 inline-block tabular-nums"
                  >
                    {siteConfig.phone}
                  </a>
                  <p className="font-sans text-xs text-[#8A93A2] mt-0.5">Calls &amp; jobsite photo texts accepted</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2A313C] bg-[#12161D] text-primary rounded-[2px]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[#707B8C]">
                    EMAIL SPECIFICATIONS
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-mono text-sm text-[#D0D4DC] hover:text-primary transition-colors mt-0.5 inline-block"
                  >
                    {siteConfig.email}
                  </a>
                  <p className="font-sans text-xs text-[#8A93A2] mt-0.5">Plans, scope briefs &amp; contractor RFP</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2A313C] bg-[#12161D] text-primary rounded-[2px]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[#707B8C]">
                    PRIMARY DISPATCH ZONE
                  </p>
                  <p className="font-display text-sm font-bold uppercase tracking-[0.04em] text-white mt-0.5">
                    {siteConfig.serviceArea}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2A313C] bg-[#12161D] text-primary rounded-[2px]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[#707B8C]">
                    DISPATCH HOURS
                  </p>
                  <ul className="mt-1 space-y-1 text-xs text-[#9DA3AF]">
                    {siteConfig.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-6">
                        <span className="font-display uppercase font-semibold">{h.day}</span>
                        <span className="font-mono text-white tabular-nums">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>
          </div>

          {/* Insurance trust badge */}
          <div className="mt-8 border border-[#202732] bg-[#0E1217] p-4 rounded-[2px]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-white">
                LICENSED &amp; FULLY INSURED
              </span>
            </div>
            <p className="mt-1 font-sans text-[0.72rem] text-[#8A93A2] leading-normal">
              All commercial hauling, dump trailers, and skid steer operations carry complete commercial liability coverage.
            </p>
          </div>
        </div>

        {/* Right Column: Commercial Quote Form (7 cols) */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
