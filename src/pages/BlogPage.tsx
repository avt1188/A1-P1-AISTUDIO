import { Link } from 'react-router-dom';
import { PageHero } from '../components/page-hero';
import { Photo } from '../components/ui';
import { PAGE_HEROES, POSTS, formatDate } from '../lib/content';

export default function BlogPage() {
  const [featured, ...rest] = POSTS;
  return (
    <>
      <PageHero {...PAGE_HEROES.blog} />
      <div className="container-site pb-24 pt-10 lg:pb-30 lg:pt-18">
        <Link to={`/blog/${featured.slug}`} className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <Photo src={featured.image} alt={featured.title} eager className="aspect-[16/10]" />
          <div>
            <p className="m-0 font-mono text-xs text-dim">
              <span className="font-bold text-a1red">{featured.category}</span> · {formatDate(featured.date)}
            </p>
            <h2 className="m-0 mt-3.5 font-display text-[clamp(2rem,9vw,3rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-balance text-white lg:text-[clamp(2rem,3.8vw,3rem)]">
              {featured.title}
            </h2>
            <p className="m-0 mt-4 text-base leading-relaxed text-muted">{featured.excerpt}</p>
          </div>
        </Link>
        <div className="mt-20 lg:mt-24">
          {rest.map((p) => (
            <Link
              key={p.slug}
              to={`/blog/${p.slug}`}
              className="grid grid-cols-[1fr_96px] items-start gap-x-5 gap-y-2 border-t border-steel py-7 transition-colors sm:grid-cols-[1fr_160px] lg:grid-cols-[150px_1fr_180px] lg:items-center lg:gap-x-12 lg:hover:bg-graphite-hover"
            >
              <span className="col-span-2 font-mono text-xs text-faint lg:col-span-1">{formatDate(p.date)}</span>
              <div>
                <h3 className="m-0 font-display text-[clamp(1.4rem,6vw,2rem)] font-extrabold uppercase leading-none text-white lg:text-[clamp(1.5rem,2.6vw,2rem)]">{p.title}</h3>
                <p className="m-0 mt-2 text-sm leading-relaxed text-muted">{p.excerpt}</p>
              </div>
              <Photo src={p.image} alt="" className="aspect-[4/3]" />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
