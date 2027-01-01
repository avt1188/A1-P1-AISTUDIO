import { Link } from 'react-router-dom';
import { Icon } from './icons';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/content';

/** Closing red band on every page except Contact. */
export function CtaBand() {
  return (
    <section className="bg-a1red">
      <div className="container-site flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:py-26">
        <h2 className="m-0 font-headline text-[clamp(3.5rem,17vw,8rem)] font-normal leading-[0.82] text-white lg:text-[clamp(3.5rem,9vw,8rem)]">
          You call.
          <span className="block text-carbon">We haul.</span>
        </h2>
        <div className="flex flex-col items-start gap-4">
          <a href={PHONE_HREF} className="inline-flex items-center gap-4 font-mono text-[clamp(1.6rem,7.5vw,2.6rem)] font-bold text-white lg:text-[clamp(1.6rem,3.2vw,2.6rem)]">
            <Icon name="phone" size="service" />
            {PHONE_DISPLAY}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 whitespace-nowrap border-b-2 border-carbon pb-1.5 font-display text-[15px] font-bold tracking-[0.12em] text-carbon"
          >
            OR REQUEST A FREE QUOTE
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
