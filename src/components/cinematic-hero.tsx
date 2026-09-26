/**
 * Cinematic Hero Component
 *
 * Primary visual anchor and visual peak for the A1 Services commercial web platform:
 * - Visual Hierarchy Role: PEAK 1 (Strongest visual moment on the page).
 * - Primary Notice: The commanding distressed typography: "YOU CALL" (warm white) & "WE HAUL" (A1 red)
 *   grounded by the commercial vehicle fleet photography (White Silverado 1500 + Army Green Dump Trailer).
 * - Secondary Notice: Commercial fleet dispatch module featuring "The #1 Hauling Service in Pinellas County"
 *   and the prominent, high-contrast "REQUEST A FREE QUOTE" primary CTA button.
 * - Supporting Elements: Distressed subtitle "LOCAL. RELIABLE. PROFESSIONAL.", 4 concise value proofs,
 *   and direct communication row (Website, Instagram, Direct Phone).
 * - Anti-Slop & Reductions: Calibrated background watermark to quiet atmospheric depth (does not compete with foreground type);
 *   streamlined dispatch module internal items by removing redundant icon border boxes for superior typographic clarity.
 *
 * Use Cases:
 * 1. Immediate customer acquisition for residential cleanouts, dumpster rentals, and contractor hauling.
 * 2. Rapid conversion path via direct phone dialing or online quote submission.
 */

import { useReducedMotion, motion } from 'motion/react';
import {
  Phone,
  ArrowRight,
  Globe,
  Instagram,
  Check,
} from 'lucide-react';
import { Link } from '@/src/lib/router';
import { siteConfig } from '@/src/lib/site-config';

export interface ValueProp {
  id: string;
  title: string;
  description: string;
}

export const heroValueProps: ValueProp[] = [
  {
    id: 'prop-local',
    title: 'Local. Reliable. Professional.',
    description: 'Serving Pinellas homeowners, commercial sites & contractors.',
  },
  {
    id: 'prop-ontime',
    title: 'On-Time Dispatch Windows.',
    description: 'Guaranteed arrival times with direct operator updates.',
  },
  {
    id: 'prop-equipped',
    title: 'Commercial Fleet & 14k Dump Trailer.',
    description: 'Chevy Silverado 1500 rig & driveway protection timbers.',
  },
  {
    id: 'prop-pricing',
    title: 'Guaranteed Upfront Quotes.',
    description: 'Clear written pricing with zero hidden tipping charges.',
  },
];

/**
 * CinematicHero renders the primary commercial vehicle hero visual for the homepage.
 *
 * @returns {JSX.Element} The rendered hero section.
 */
export function CinematicHero() {
  console.info('[CinematicHero] Rendering commercial fleet hero section');

  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#070809] flex items-end pt-24 pb-12 sm:pb-16 lg:pt-28 lg:pb-16"
      aria-label="A1 Services Hero"
    >
      {/* 1. Full-Screen Photographic Environment with Subtle Cinematic Scale */}
      <motion.div
        className="absolute inset-0 z-0 h-full w-full pointer-events-none"
        initial={{ scale: 1 }}
        animate={
          shouldReduceMotion
            ? { scale: 1 }
            : { scale: [1, 1.025, 1] }
        }
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img
          src="/images/a1-fleet-hero.jpg"
          alt="A1 Services White Chevrolet Silverado 1500 hitched to army green hydraulic dump trailer"
          className="h-full w-full object-cover object-[62%_center] sm:object-[64%_center] lg:object-[68%_center] select-none cinematic-img"
          loading="eager"
          fetchPriority="high"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* 2. Architectural A1 SERVICES Background Wall Typography (Quiet Depth) */}
      <div
        className="absolute top-[8%] sm:top-[10%] lg:top-[9%] inset-x-0 flex justify-center pointer-events-none select-none z-1 overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display font-black text-[13.5vw] lg:text-[15vw] tracking-[0.06em] text-white/[0.045] sm:text-white/[0.055] uppercase whitespace-nowrap leading-none select-none drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)]"
          style={{
            WebkitTextStroke: '1px rgba(255,255,255,0.05)',
          }}
        >
          A1 SERVICES
        </span>
      </div>

      {/* 3. Atmospheric Industrial Work Floodlights */}
      <div
        className="absolute top-1/4 right-[5%] w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none z-1"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-1/4 w-[480px] h-36 bg-amber-500/12 blur-2xl pointer-events-none z-1"
        aria-hidden="true"
      />

      {/* Localized Readability Gradients (Carefully Scrimmed for Maximum Contrast) */}
      <div
        className="absolute inset-y-0 left-0 w-full sm:w-2/3 lg:w-3/5 z-1 pointer-events-none bg-gradient-to-r from-[#070809]/95 via-[#070809]/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 inset-x-0 h-40 z-1 pointer-events-none bg-gradient-to-t from-[#070809] via-[#070809]/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 inset-x-0 h-28 z-1 pointer-events-none bg-gradient-to-b from-[#070809]/85 via-[#070809]/40 to-transparent"
        aria-hidden="true"
      />

      {/* 4. Main Editorial Composition Grid */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-end">
          
          {/* ========================================================= */}
          {/* LEFT COLUMN: COMMANDING HEADLINE "YOU CALL / WE HAUL"     */}
          {/* ========================================================= */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 xl:col-span-7 flex flex-col justify-end"
          >
            <motion.div variants={itemVariants} className="space-y-0">
              <h1 className="font-display font-black uppercase select-none">
                <span className="block text-[3.25rem] xs:text-[3.85rem] sm:text-7xl md:text-8xl lg:text-[6.2rem] xl:text-[7.6rem] font-black uppercase tracking-[-0.025em] sm:tracking-[-0.03em] leading-[0.82] text-[#EDEDEA] headline-distressed-white whitespace-nowrap filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.98)] drop-shadow-[0_14px_34px_rgba(0,0,0,0.95)]">
                  YOU CALL
                </span>
                <span className="block text-[3.25rem] xs:text-[3.85rem] sm:text-7xl md:text-8xl lg:text-[6.2rem] xl:text-[7.6rem] font-black uppercase tracking-[-0.025em] sm:tracking-[-0.03em] leading-[0.82] text-primary headline-distressed-red whitespace-nowrap filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.98)] drop-shadow-[0_14px_34px_rgba(0,0,0,0.95)] mt-1.5 sm:mt-2">
                  WE HAUL
                </span>
              </h1>

              {/* Subtitle: LOCAL. RELIABLE. PROFESSIONAL. */}
              <div className="mt-3.5 sm:mt-4 lg:mt-5 flex items-center gap-2 sm:gap-3">
                <div className="relative pb-1">
                  <span className="font-display text-xs sm:text-sm md:text-[0.9375rem] font-bold uppercase tracking-[0.24em] text-[#EDEDEA]">
                    LOCAL.
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-primary shadow-[0_0_6px_rgba(200,16,18,0.7)]" />
                </div>
                <span className="font-display text-xs sm:text-sm md:text-[0.9375rem] font-bold uppercase tracking-[0.24em] text-[#D0D4DC]">
                  RELIABLE. PROFESSIONAL.
                </span>
              </div>
            </motion.div>

            {/* Desktop Hero Information Row: Clean Metadata */}
            <motion.div
              variants={itemVariants}
              className="mt-6 pt-5 border-t border-white/10 hidden lg:flex flex-wrap items-center gap-y-2.5 gap-x-5 sm:gap-x-7"
            >
              {/* Website */}
              <a
                href={siteConfig.social.websiteHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 font-display text-xs sm:text-[13px] font-bold tracking-[0.14em] text-[#B8BECA] hover:text-white transition-colors"
                aria-label="Visit A1 Hauling official website"
              >
                <Globe className="h-3.5 w-3.5 text-white/70 transition-colors group-hover:text-primary" />
                <span>{siteConfig.social.website}</span>
              </a>

              <span className="inline-block h-3 w-[1px] bg-white/20" aria-hidden="true" />

              {/* Instagram */}
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 font-display text-xs sm:text-[13px] font-bold tracking-[0.14em] text-[#B8BECA] hover:text-white transition-colors"
                aria-label="Follow A1 Services on Instagram"
              >
                <Instagram className="h-3.5 w-3.5 text-white/70 transition-colors group-hover:text-primary" />
                <span>{siteConfig.social.instagramHandle}</span>
              </a>

              <span className="inline-block h-3 w-[1px] bg-white/20" aria-hidden="true" />

              {/* Direct Phone */}
              <a
                href={siteConfig.phoneHref}
                className="group inline-flex items-center gap-2 font-display text-xs sm:text-[13px] font-bold tracking-[0.14em] text-[#B8BECA] hover:text-white transition-colors"
                aria-label="Call A1 Services direct dispatch"
              >
                <Phone className="h-3.5 w-3.5 text-white/70 transition-colors group-hover:text-primary" />
                <span className="font-mono-spec tabular-nums">{siteConfig.phone}</span>
              </a>
            </motion.div>
          </motion.div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: HIGH-CONVERSION DISPATCH MODULE             */}
          {/* ========================================================= */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 xl:col-span-5 flex flex-col justify-end"
          >
            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden border border-[#2B3340] bg-[#0E1217]/95 p-6 sm:p-7 lg:p-8 shadow-2xl shadow-black/90 backdrop-blur-md rounded-[2px]"
            >
              {/* Precision Top Red Accent */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-primary" />

              {/* Module Header */}
              <div className="flex items-center justify-between mb-2">
                <span className="type-label-mono text-primary font-bold tracking-[0.22em]">
                  COMMERCIAL DISPATCH
                </span>
                <span className="font-mono text-[0.6875rem] text-[#8A93A2] tracking-[0.16em] uppercase tabular-nums">
                  PINELLAS CO.
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-[1.85rem] font-extrabold uppercase tracking-[-0.015em] text-white leading-[1.05]">
                <span>The #1 Hauling Service</span>
                <span className="block mt-0.5 text-[#C5CAD4]">in Pinellas County</span>
              </h2>

              {/* Accent Line */}
              <div
                className="mt-3.5 mb-5 h-[2px] w-12 bg-primary shadow-[0_0_8px_rgba(200,16,18,0.7)]"
                aria-hidden="true"
              />

              {/* Value Propositions: Clean Typographic Hierarchy */}
              <div className="space-y-3">
                {heroValueProps.map((prop) => (
                  <div key={prop.id} className="flex items-start gap-2.5">
                    <span
                      className="mt-1 flex size-3.5 items-center justify-center text-primary shrink-0"
                      aria-hidden="true"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <div>
                      <p className="font-display text-xs sm:text-[13px] font-bold uppercase tracking-[0.03em] text-[#F4F4F2] leading-snug">
                        {prop.title}
                      </p>
                      <p className="font-sans text-xs text-[#9DA3AF] leading-relaxed mt-0.5 max-w-sm">
                        {prop.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dominant Primary Action CTA */}
              <Link
                id="hero-request-quote-cta"
                href="/contact"
                className="group mt-6 sm:mt-7 flex h-12 sm:h-13 w-full items-center justify-center gap-2.5 bg-primary px-6 font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-white leading-none shadow-[0_0_18px_rgba(200,16,18,0.45)] transition-all duration-200 hover:bg-[#E5181B] hover:shadow-[0_0_28px_rgba(200,16,18,0.7)] active:scale-[0.99] rounded-[2px]"
              >
                <span>REQUEST A FREE QUOTE</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Mobile-Only Information Row */}
            <motion.div
              variants={itemVariants}
              className="mt-5 pt-4 border-t border-white/10 flex lg:hidden flex-wrap items-center justify-center gap-y-2 gap-x-4 text-center"
            >
              <a
                href={siteConfig.social.websiteHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-[#B8BECA]"
              >
                <Globe className="h-3.5 w-3.5 text-primary" />
                <span>{siteConfig.social.website}</span>
              </a>
              <span className="inline-block h-3 w-[1px] bg-white/20" aria-hidden="true" />
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-[#B8BECA]"
              >
                <Instagram className="h-3.5 w-3.5 text-primary" />
                <span>{siteConfig.social.instagramHandle}</span>
              </a>
              <span className="inline-block h-3 w-[1px] bg-white/20" aria-hidden="true" />
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-[#B8BECA]"
              >
                <Phone className="h-3.5 w-3.5 text-primary" />
                <span className="font-mono-spec tabular-nums">{siteConfig.phone}</span>
              </a>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Clean Bottom Hairline */}
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-[#222832]" aria-hidden="true" />
    </section>
  );
}
