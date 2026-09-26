/**
 * Blog Post Detail Page Component
 *
 * Detailed project guide / article view:
 * - Clean unboxed metadata with typographic separators (anti-slop rule)
 * - Industrial steel layout with sharp borders and measured scrim overlays
 * - High-legibility typography with measure constrained to 65-75ch
 */

import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Link } from '@/src/lib/router';
import { CtaBand } from '@/src/components/cta-band';
import { blogPosts, formatDate } from '@/src/lib/content';

/**
 * BlogPostPage renders a single blog post article.
 *
 * @param {{ slug: string }} props - Component props containing article slug.
 * @returns {JSX.Element} The rendered article page.
 */
export function BlogPostPage({ slug }: { slug: string }) {
  console.info('[BlogPostPage] Rendering article slug:', slug);
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 pt-36 pb-24 text-center">
        <h1 className="font-display text-4xl font-bold uppercase text-white">Article Not Found</h1>
        <p className="mt-4 text-sm text-[#9DA3AF]">
          The article you are looking for does not exist or has been relocated.
        </p>
        <Link
          href="/blog"
          className="mt-8 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-primary hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Field Guides
        </Link>
      </div>
    );
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article>
        {/* Hero Header */}
        <div className="relative h-[45vh] min-h-[360px] w-full overflow-hidden bg-[#0A0D11] border-b border-[#242C37]">
          <img
            src={post.image || '/placeholder.svg'}
            alt={post.title}
            className="absolute inset-0 h-full w-full object-cover cinematic-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070809] via-[#070809]/80 to-[#070809]/40" />
          
          <div className="absolute inset-x-0 bottom-0 pt-24 pb-8">
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              {/* Clean unboxed metadata */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#8A93A2] tabular-nums">
                <span className="text-primary font-bold uppercase tracking-wider">{post.category}</span>
                <span aria-hidden="true">•</span>
                <span>{formatDate(post.date)}</span>
                <span aria-hidden="true">•</span>
                <span>{post.readingTime}</span>
              </div>

              <h1 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[-0.015em] text-white leading-[0.96] [text-wrap:balance]">
                {post.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Prose Body */}
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.14em] text-[#8A93A2] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 text-primary" />
            Back to Field Guides
          </Link>

          <div className="mt-8 space-y-6 text-base sm:text-lg leading-[1.75] text-[#D0D4DC] font-sans [text-wrap:pretty]">
            {post.body.map((para, i) => (
              <p key={i}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="border-t border-[#242C37] bg-[#0A0D11] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-xl font-bold uppercase tracking-[-0.01em] text-white">
              Related Field Guides
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group flex gap-4 border border-[#242C37] bg-[#10141A] p-4 transition-colors hover:border-[#3D4756] rounded-[2px]"
                >
                  <div className="relative h-24 w-32 shrink-0 overflow-hidden border border-[#202732] bg-[#07090C] rounded-[2px]">
                    <img
                      src={r.image || '/placeholder.svg'}
                      alt={r.title}
                      className="h-full w-full object-cover cinematic-img transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-primary">
                      {r.category}
                    </span>
                    <h3 className="font-display mt-1 text-base font-bold uppercase tracking-[-0.005em] text-white group-hover:text-primary transition-colors leading-snug [text-wrap:balance]">
                      {r.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
