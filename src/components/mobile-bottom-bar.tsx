import { Link } from 'react-router-dom';
import { Icon } from './icons';
import { PHONE_HREF } from '../lib/content';

/** Pinned call/quote dock below the lg breakpoint. 56px + safe area. */
export function MobileBottomBar() {
  return (
    <aside
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-steel bg-menu pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <a href={PHONE_HREF} className="flex h-14 items-center justify-center gap-2.5 font-display text-sm font-extrabold tracking-[0.14em] text-white">
        <span className="text-a1red"><Icon name="phone" /></span>
        CALL NOW
      </a>
      <Link to="/contact" className="flex h-14 items-center justify-center gap-2.5 bg-a1red font-display text-sm font-extrabold tracking-[0.14em] text-white">
        FREE QUOTE
        <Icon name="arrow" />
      </Link>
    </aside>
  );
}
