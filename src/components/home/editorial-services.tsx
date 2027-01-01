import { Link } from 'react-router-dom';
import { Photo, TextLink, sectionTitle } from '../ui';
import { SERVICES } from '../../lib/content';

export function EditorialServices() {
  return (
    <section className="bg-carbon pb-[clamp(80px,9vw,120px)] pt-[clamp(88px,12vw,176px)]">
      <div className="container-site">
        <div className="flex flex-col gap-5 pb-10 lg:flex-row lg:items-end lg:gap-16 lg:pb-12">
          <h2 className={sectionTitle + ' text-[clamp(2.75rem,12vw,5rem)] lg:flex-[7_1_0] lg:text-[clamp(2.75rem,6vw,5rem)]'}>
            Four services.
            <span className="block text-[#6B7483]">One crew.</span>
          </h2>
          <p className="m-0 text-base leading-relaxed text-muted sm:text-[17px] lg:flex-[4_1_0]">
            Trailer delivery, cleanouts, earthmoving and storm response for Pinellas homeowners, contractors and commercial sites.
          </p>
        </div>

        {SERVICES.map((s) => (
          <Link
            key={s.slug}
            to={`/services#${s.slug}`}
            className="group flex flex-col gap-4 border-t border-steel py-7 transition-colors lg:flex-row lg:items-center lg:gap-10 lg:hover:bg-graphite-hover"
          >
            <div className="aspect-[16/10] overflow-hidden bg-graphite lg:order-last lg:aspect-[4/3] lg:w-[200px] lg:shrink-0">
              <Photo src={s.image} alt={s.title} className="h-full" />
            </div>
            <div className="flex items-baseline gap-4 lg:contents">
              <span className="font-mono text-sm font-bold text-a1red lg:w-14 lg:shrink-0">{s.number}</span>
              <h3 className="m-0 font-display text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.01em] text-offwhite lg:flex-[3_1_0] lg:text-[clamp(2rem,3.6vw,3rem)]">
                {s.title}
              </h3>
            </div>
            <p className="m-0 text-[15px] leading-relaxed text-muted lg:flex-[2_1_0]">{s.short}</p>
          </Link>
        ))}

        <div className="border-t border-steel pt-7">
          <TextLink to="/services">SERVICE DETAILS</TextLink>
        </div>
      </div>
    </section>
  );
}
