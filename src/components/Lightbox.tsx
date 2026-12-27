import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface LightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function Lightbox({ photos, activeIndex, onClose, onSelect }: LightboxProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelect((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onSelect((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onSelect]);

  if (activeIndex === null || !photos[activeIndex]) {
    return null;
  }

  const current = photos[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t.lightbox.closeLabel}
        className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-zinc-900/90 text-white transition hover:border-brand-red hover:bg-brand-red"
      >
        <X className="h-5 w-5" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label={t.lightbox.prevLabel}
            className="absolute left-3 sm:left-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-zinc-900/85 text-white transition hover:border-brand-red hover:bg-brand-red"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((activeIndex + 1) % photos.length);
            }}
            aria-label={t.lightbox.nextLabel}
            className="absolute right-3 sm:right-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-zinc-900/85 text-white transition hover:border-brand-red hover:bg-brand-red"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div
        className="relative max-w-5xl w-full flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950 shadow-2xl">
          <img
            src={current.src}
            alt={current.alt}
            className="mx-auto max-h-[75vh] w-auto object-contain"
          />
        </div>
        <div className="flex w-full items-center justify-between px-2 text-sm text-zinc-300">
          <p className="font-medium">{current.caption ?? current.alt}</p>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-zinc-200">
            {activeIndex + 1} / {photos.length}
          </span>
        </div>
      </div>
    </div>
  );
}
