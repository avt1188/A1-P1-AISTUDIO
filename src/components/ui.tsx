import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './icons';
import type { Spec } from '../lib/content';

/** Underlined text link with a red rule — the design's only secondary CTA style. */
export function TextLink({ to, children, back = false }: { to: string; children: ReactNode; back?: boolean }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 whitespace-nowrap border-b-2 border-a1red pb-1.5 font-display text-[15px] font-bold tracking-[0.12em] text-offwhite transition-colors hover:text-white"
    >
      {back && <Icon name="arrowL" />}
      {children}
      {!back && <Icon name="arrow" />}
    </Link>
  );
}

/** Primary red button. */
export function PrimaryButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex h-14 items-center justify-center gap-3.5 bg-a1red px-8 font-display text-[15px] font-extrabold tracking-[0.14em] text-white transition-colors hover:bg-a1red-bright"
    >
      {children}
      <Icon name="arrow" />
    </Link>
  );
}

/**
 * Hairline-divided label/value rows. Mobile: label stacked over value so long
 * values never squeeze; sm+: label left, value right as designed.
 */
export function SpecList({ specs, className = '' }: { specs: Spec[]; className?: string }) {
  return (
    <dl className={className}>
      {specs.map((sp) => (
        <div
          key={sp.label}
          className="flex flex-col gap-1 border-t border-hairline py-3 text-[13px] sm:flex-row sm:justify-between sm:gap-6 sm:text-sm"
        >
          <dt className="shrink-0 text-dim">{sp.label}</dt>
          <dd className="m-0 text-offwhite sm:text-right">{sp.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={'photo-grade block w-full object-cover ' + className}
    />
  );
}

/** Heading style shared by section titles. */
export const sectionTitle =
  'm-0 font-display font-black uppercase leading-[0.9] tracking-[-0.02em] text-offwhite';
