import { Photo, SpecList, TextLink, sectionTitle } from '../ui';
import { FLEET } from '../../lib/content';

export function FleetShowcase() {
  return (
    <section className="bg-carbon">
      <div className="relative h-[clamp(340px,56vw,720px)] overflow-hidden">
        <Photo src="/images/a1-cinematic-hero.jpg" alt="7×14 ft army green hydraulic dump trailer" className="h-full" />
        <div className="absolute inset-x-0 bottom-0 h-[60%] bg-linear-to-t from-carbon to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="container-site pb-8 lg:pb-10">
            <h2 className={sectionTitle + ' text-[clamp(2.5rem,11vw,5rem)] lg:text-[clamp(2.75rem,6vw,5rem)]'}>
              Our own rig.
              <span className="block text-fog">Our own trailer.</span>
            </h2>
          </div>
        </div>
      </div>
      <div className="container-site pb-[clamp(88px,12vw,176px)] pt-8 lg:pt-12">
        <p className="m-0 mb-12 max-w-[600px] text-base leading-relaxed text-muted sm:text-[17px] lg:mb-14">
          We don't sub out work or show up in passenger cars. Every job runs on our own commercial rig and trailer.
        </p>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          {FLEET.map((u) => (
            <div key={u.tag}>
              <p className="m-0 font-mono text-xs font-bold tracking-[0.16em] text-a1red">{u.tag}</p>
              <h3 className="m-0 mt-2.5 font-display text-[1.9rem] font-extrabold uppercase leading-[1.02] text-balance text-offwhite">{u.name}</h3>
              <SpecList specs={u.specs} className="mt-6" />
            </div>
          ))}
        </div>
        <div className="mt-12">
          <TextLink to="/equipment">FULL FLEET SPECS</TextLink>
        </div>
      </div>
    </section>
  );
}
