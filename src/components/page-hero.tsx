/**
 * Page Hero Banner Component
 *
 * Secondary page header for internal routes:
 * - Breadcrumb navigation
 * - Industrial technical eyebrow with red tick mark
 * - Heavy industrial condensed title with measure constraint
 * - Subtle tech grid background with left red hairline indicator
 */

import { Link } from '@/src/lib/router';

/**
 * PageHero renders the top banner for sub-pages.
 *
 * @param {{ eyebrow?: string; title: string; description?: string }} props
 * @returns {JSX.Element} The rendered sub-page hero.
 */
export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative border-b border-[#242C37] bg-[#070809] overflow-hidden">
      {/* Subtle industrial grid lines */}
      <div className="absolute inset-0 tech-grid-bg opacity-30 pointer-events-none" aria-hidden="true" />
      {/* Left red accent hairline */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary" />

      <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-20 lg:px-8 lg:pt-36 lg:pb-22">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs font-mono tracking-[0.12em] uppercase text-[#8A93A2]">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span className="text-[#363F4E]">/</span>
          <span className="text-white">{title}</span>
        </nav>

        {eyebrow && (
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-primary inline-block" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-primary font-bold">
              {eyebrow}
            </span>
          </div>
        )}

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] max-w-4xl leading-[0.94] [text-wrap:balance]">
          {title}
        </h1>

        {description && (
          <p className="mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#9DA3AF] [text-wrap:pretty]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
