import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from './icons';
import { Photo } from './ui';

interface Item {
  src: string;
  alt: string;
}

export function GalleryGrid({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  return (
    <>
      <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
        {items.map((g, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setOpen(i)}
            className={'flex cursor-pointer flex-col gap-3 border-0 bg-transparent p-0 text-left ' + (i === 0 ? 'sm:col-span-2 lg:row-span-2' : '')}
          >
            <Photo src={g.src} alt={g.alt} className={'aspect-[4/3] min-h-0 ' + (i === 0 ? 'lg:aspect-auto lg:flex-1' : '')} />
            <span className="text-[13px] text-dim">{g.alt}</span>
          </button>
        ))}
      </div>
      {open !== null && <Lightbox item={items[open]} onClose={() => setOpen(null)} onStep={step} />}
    </>
  );
}

function Lightbox({ item, onClose, onStep }: { item: Item; onClose: () => void; onStep: (d: number) => void }) {
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onStep(-1);
      if (e.key === 'ArrowRight') onStep(1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onStep]);

  const navBtn = 'absolute flex min-h-11 min-w-11 cursor-pointer items-center justify-center border-0 bg-transparent p-3 text-offwhite';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
      }}
      className="fixed inset-0 z-60 flex items-center justify-center bg-[rgba(7,8,9,0.97)] px-4 py-16"
    >
      <button type="button" onClick={onClose} className={navBtn + ' right-4 top-4 gap-2.5 font-display text-[15px] font-bold tracking-[0.14em] lg:right-6 lg:top-5'}>
        CLOSE
        <Icon name="close" />
      </button>
      <img
        src={item.src}
        alt={item.alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-full max-w-[min(1100px,100%)] object-contain"
      />
      <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); onStep(-1); }} className={navBtn + ' bottom-4 left-4 lg:bottom-auto'}>
        <Icon name="arrowL" size="service" />
      </button>
      <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); onStep(1); }} className={navBtn + ' bottom-4 right-4 lg:bottom-auto'}>
        <Icon name="arrow" size="service" />
      </button>
    </div>
  );
}
