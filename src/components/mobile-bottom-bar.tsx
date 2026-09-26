/**
 * Mobile Bottom Conversion Bar
 *
 * Provides immediate mobile-first action access:
 * - Direct tap-to-call: "CALL (727) 666-4133"
 * - Direct quote request: "GET A FREE QUOTE"
 * - Strictly bounded height (52px + safe-area) complying with the 15% mobile sticky viewport cap
 * - Rendered only on mobile/tablet viewports (< 1024px)
 */

import { Phone, ArrowRight } from 'lucide-react';
import { Link } from '@/src/lib/router';
import { siteConfig } from '@/src/lib/site-config';

/**
 * MobileBottomBar renders a high-conversion anchored action strip on mobile devices.
 *
 * @returns {JSX.Element} The rendered mobile conversion bar.
 */
export function MobileBottomBar() {
  console.info('[MobileBottomBar] Rendering mobile conversion bar');

  return (
    <aside
      id="mobile-conversion-dock"
      aria-label="Mobile Quick Actions"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#2A313C] bg-[#0A0C0F]/95 backdrop-blur-md px-3 py-2 lg:hidden shadow-[0_-8px_24px_rgba(0,0,0,0.85)]"
      style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="grid grid-cols-2 gap-2">
        {/* Immediate Call Action */}
        <a
          id="mobile-dock-call-btn"
          href={siteConfig.phoneHref}
          className="flex h-11 items-center justify-center gap-2 border border-[#303844] bg-[#14181E] text-white font-display text-xs font-extrabold uppercase tracking-[0.14em] leading-none transition-colors active:bg-[#1E242C] active:border-primary active:text-primary rounded-[2px]"
          aria-label={`Call A1 Services dispatch at ${siteConfig.phone}`}
        >
          <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
          <span className="truncate">CALL NOW</span>
        </a>

        {/* Dominant Quote Action */}
        <Link
          id="mobile-dock-quote-btn"
          href="/contact"
          className="flex h-11 items-center justify-center gap-1.5 border border-primary bg-primary text-white font-display text-xs font-extrabold uppercase tracking-[0.14em] leading-none shadow-[0_0_12px_rgba(200,16,18,0.4)] transition-colors active:bg-[#B50E10] rounded-[2px]"
          aria-label="Request a free hauling quote"
        >
          <span className="truncate">REQUEST QUOTE</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </Link>
      </div>
    </aside>
  );
}
