import { Photo, TextLink } from '../ui';

export function WhyChooseSection() {
  return (
    <section className="section-y bg-graphite">
      <div className="container-site grid grid-cols-1 gap-10 lg:grid-cols-[6fr_5fr] lg:gap-20">
        <Photo src="/images/about-crew.png" alt="A1 Services crew" className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]" />
        <div className="lg:self-end lg:pb-4">
          <h2 className="m-0 font-display text-[clamp(2.25rem,10vw,3.5rem)] font-black uppercase leading-[0.92] tracking-[-0.015em] text-offwhite lg:text-[clamp(2.25rem,4.5vw,3.5rem)]">
            The crew contractors &amp; homeowners trust.
          </h2>
          <p className="m-0 mt-6 text-base leading-relaxed text-muted sm:text-[17px]">
            Owner-operators who respect your schedule, protect your driveway and put the price in writing before the truck rolls.
          </p>
          <div className="mt-8 lg:mt-10">
            <TextLink to="/about">ABOUT THE CREW</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
