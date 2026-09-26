import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gallery } from '@/src/lib/content';

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);

  const prev = () => {
    if (active === null) return;
    setActive((active - 1 + gallery.length) % gallery.length);
  };

  const next = () => {
    if (active === null) return;
    setActive((active + 1) % gallery.length);
  };

  const close = () => setActive(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (active === null) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {gallery.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActive(idx)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-none border border-[#2A2A2A] bg-[#111111] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-primary cursor-pointer transition-colors duration-200 hover:border-primary"
          >
            <img
              src={item.src || '/placeholder.svg'}
              alt={item.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 cinematic-img"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
              <span className="font-display text-xs tracking-[0.14em] uppercase font-bold text-[#F3F3F0]">
                {item.alt}
              </span>
            </div>
            {/* Top red accent line on hover */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100" />
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#080808]/95 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-6 top-6 inline-flex size-11 items-center justify-center border border-[#2A2A2A] bg-[#111111] text-[#F3F3F0] hover:border-primary hover:text-primary cursor-pointer rounded-none"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-6 inline-flex size-11 items-center justify-center border border-[#2A2A2A] bg-[#111111] text-[#F3F3F0] hover:border-primary hover:text-primary cursor-pointer rounded-none"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="relative flex h-[75vh] w-full max-w-5xl items-center justify-center border border-[#2A2A2A] bg-[#050505] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={gallery[active].src || '/placeholder.svg'}
              alt={gallery[active].alt}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-6 bottom-6 inline-flex size-11 items-center justify-center border border-[#2A2A2A] bg-[#111111] text-[#F3F3F0] hover:border-primary hover:text-primary md:bottom-auto cursor-pointer rounded-none"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
