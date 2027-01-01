import { Link } from 'react-router-dom';

interface Crumb {
  label: string;
  to: string;
}

/** Title band for every page except Home. */
export function PageHero({ title, desc, crumbs = [] }: { title: string; desc: string; crumbs?: Crumb[] }) {
  return (
    <section className="bg-carbon">
      <div className="container-site pb-12 pt-28 lg:pb-16 lg:pt-38">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-faint lg:mb-7">
          <Link to="/" className="hover:text-white">Home</Link>
          <span aria-hidden="true">/</span>
          {crumbs.map((c) => (
            <span key={c.to} className="contents">
              <Link to={c.to} className="hover:text-white">{c.label}</Link>
              <span aria-hidden="true">/</span>
            </span>
          ))}
          <span className="line-clamp-1 text-fog" aria-current="page">{title}</span>
        </nav>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:gap-16">
          <h1 className="m-0 font-display text-[clamp(2.5rem,11vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.02em] text-balance text-offwhite lg:flex-[7_1_0] lg:text-[clamp(2.75rem,6.5vw,5.5rem)]">
            {title}
          </h1>
          <p className="m-0 text-base leading-relaxed text-pretty text-muted sm:text-[17px] lg:flex-[4_1_0]">{desc}</p>
        </div>
      </div>
    </section>
  );
}
