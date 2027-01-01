import { REVIEWS } from '../../lib/content';

export function TestimonialsSection() {
  const [lead, ...others] = [REVIEWS[1], REVIEWS[0], REVIEWS[2]];
  return (
    <section className="section-y bg-carbon">
      <div className="container-site">
        <p className="m-0 font-mono text-xs font-bold tracking-[0.16em] text-dim">
          FROM CUSTOMERS IN ST. PETERSBURG, CLEARWATER &amp; DUNEDIN
        </p>
        <div className="mt-10 grid grid-cols-1 gap-14 lg:grid-cols-[7fr_4fr] lg:gap-20">
          <figure className="m-0">
            <blockquote className="m-0 font-display text-[clamp(1.75rem,7.5vw,3rem)] font-semibold leading-[1.08] text-pretty text-offwhite lg:text-[clamp(1.9rem,3.6vw,3rem)]">
              “{lead.quote}”
            </blockquote>
            <figcaption className="mt-7 text-sm text-muted">
              <span className="font-semibold text-white">{lead.name}</span> — {lead.project}, {lead.location}
            </figcaption>
          </figure>
          <div className="flex flex-col">
            {others.map((r) => (
              <figure key={r.name} className="m-0 border-t border-hairline py-6">
                <blockquote className="m-0 text-[15px] leading-[1.65] text-pretty text-fog">“{r.quote}”</blockquote>
                <figcaption className="mt-3.5 text-[13px] text-dim">
                  <span className="font-semibold text-white">{r.name}</span> — {r.location}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
