/**
 * Blog Page Component
 *
 * Technical guides and property cleanup articles for A1 Services:
 * - Clean unboxed metadata with typographic separators (anti-slop rule)
 * - Industrial steel cards with hairline borders and top red indicators
 * - Practical guides on dumpster sizing, junk removal, and property clearing
 */

import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Link } from '@/src/lib/router';
import { PageHero } from '@/src/components/page-hero';
import { CtaBand } from '@/src/components/cta-band';
import { blogPosts, formatDate } from '@/src/lib/content';

/**
 * BlogPage renders the knowledge base and project guides.
 *
 * @returns {JSX.Element} The rendered blog page.
 */
export function BlogPage() {
  console.info('[BlogPage] Rendering commercial blog & hauling guides');
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHero
        eyebrow="06. KNOWLEDGE BASE &amp; GUIDES"
        title="Field Guides &amp; Project Tips"
        description="Practical guidance on roll-off dumpster sizing, hazardous debris regulations, contractor logistics, and property cleanout preparation."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Featured Post */}
        {featured && (
          <Link
            id={`blog-featured-${featured.slug}`}
            href={`/blog/${featured.slug}`}
            className="group relative grid items-center gap-8 border border-[#242C37] bg-[#10141A] p-6 sm:p-8 lg:grid-cols-2 rounded-[2px] transition-colors hover:border-[#3D4756]"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />

            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#2A3340] bg-[#07090C] rounded-[2px]">
              <img
                src={featured.image || '/placeholder.svg'}
                alt={featured.title}
                className="h-full w-full object-cover cinematic-img transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>
              {/* Clean unboxed metadata with typographic separators */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#8A93A2] tabular-nums">
                <span className="text-primary font-bold uppercase tracking-wider">{featured.category}</span>
                <span aria-hidden="true">•</span>
                <span>{formatDate(featured.date)}</span>
                <span aria-hidden="true">•</span>
                <span>{featured.readingTime}</span>
              </div>

              <h2 className="font-display mt-3 text-2xl sm:text-3xl font-black uppercase tracking-[-0.015em] text-white leading-tight [text-wrap:balance]">
                {featured.title}
              </h2>

              <p className="mt-3 font-sans text-sm leading-relaxed text-[#9DA3AF] max-w-xl">
                {featured.excerpt}
              </p>

              <div className="mt-6 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-primary group-hover:text-[#E5181B] transition-colors">
                <span>READ COMPLETE GUIDE</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        )}

        {/* Secondary Posts */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              id={`blog-card-${post.slug}`}
              href={`/blog/${post.slug}`}
              className="group relative flex flex-col overflow-hidden border border-[#242C37] bg-[#10141A] rounded-[2px] transition-colors hover:border-[#3D4756]"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#1E2530] bg-[#07090C]">
                <img
                  src={post.image || '/placeholder.svg'}
                  alt={post.title}
                  className="h-full w-full object-cover cinematic-img transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                {/* Clean unboxed metadata */}
                <div className="flex items-center gap-2 text-xs font-mono text-[#8A93A2] tabular-nums">
                  <span className="text-primary font-bold uppercase tracking-wider">{post.category}</span>
                  <span aria-hidden="true">•</span>
                  <span>{post.readingTime}</span>
                </div>

                <h3 className="font-display mt-2.5 text-xl font-bold uppercase tracking-[-0.01em] text-white leading-snug [text-wrap:balance]">
                  {post.title}
                </h3>

                <p className="mt-2 flex-1 font-sans text-xs sm:text-[13px] leading-relaxed text-[#9DA3AF]">
                  {post.excerpt}
                </p>

                <div className="mt-5 pt-3.5 border-t border-[#1E2530] flex items-center justify-between text-xs font-mono text-[#707B8C] tabular-nums">
                  <span>{formatDate(post.date)}</span>
                  <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-primary group-hover:text-white transition-colors">
                    READ &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <CtaBand />
    </>
  );
}
