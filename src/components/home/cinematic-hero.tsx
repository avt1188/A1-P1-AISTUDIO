import { Icon } from '../icons';
import { PrimaryButton } from '../ui';
import { PHONE_DISPLAY, PHONE_HREF } from '../../lib/content';
import { useOpenStatus } from '../../lib/hours';

export function CinematicHero() {
  const status = useOpenStatus();
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-carbon pb-[calc(56px+56px+env(safe-area-inset-bottom))] pt-28 lg:min-h-screen lg:pb-14 lg:pt-30">
      <img
        src="/images/a1-fleet-hero.jpg"
        alt="A1 Services Chevrolet Silverado with army green dump trailer"
        fetchPriority="high"
        className="photo-grade absolute inset-0 h-full w-full object-cover object-[68%_center]"
      />
      {/* Phones: the copy sits low over the photo, so the bottom fade carries most of the contrast. */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[rgba(7,8,9,0.85)] via-[rgba(7,8,9,0.35)] to-transparent lg:from-[rgba(7,8,9,0.92)] lg:via-[rgba(7,8,9,0.55)] lg:via-45% lg:to-70%" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-linear-to-t from-carbon via-[rgba(7,8,9,0.75)] to-transparent lg:h-[45%] lg:via-transparent" />

      <div className="container-site relative">
        <h1 className="m-0 font-headline text-[clamp(4rem,23vw,10.5rem)] font-normal leading-[0.8] tracking-[-0.01em]">
          <span className="text-distressed-white block whitespace-nowrap">YOU CALL</span>
          <span className="text-distressed-red mt-1.5 block whitespace-nowrap">WE HAUL</span>
        </h1>
        <div className="mt-8 flex flex-col gap-7 lg:mt-14 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-x-12 lg:gap-y-6">
          <p className="m-0 max-w-[520px] text-base leading-normal text-pretty text-mist sm:text-lg">
            Pinellas County's hauling crew. Dump trailer drops, cleanouts, lot clearing and storm response — quoted upfront, on real commercial equipment.
          </p>
          <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <PrimaryButton to="/contact">REQUEST A FREE QUOTE</PrimaryButton>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 font-mono text-lg font-bold text-offwhite">
                <span className="text-a1red"><Icon name="phone" /></span>
                {PHONE_DISPLAY}
              </a>
              <span className="inline-flex items-center gap-2 text-[13px] text-muted">
                <Icon name="clock" size="ind" />
                {status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
