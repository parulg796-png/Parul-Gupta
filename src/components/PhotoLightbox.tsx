import { useEffect } from 'react';
import { X } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

interface PhotoLightboxProps {
  photo: { src: string; title: string; note: string } | null;
  onClose: () => void;
}

export function PhotoLightbox({ photo, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17191E]/88 p-4 backdrop-blur-xs sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
    >
      <div
        className="reveal-soft relative flex max-h-[90vh] w-full max-w-[1000px] flex-col overflow-hidden rounded-2xl bg-[#17191E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-white">
          <div className="min-w-0">
            <p className="truncate font-display text-[15px] font-bold">{photo.title}</p>
            <p className="truncate text-[12px] text-slate-300">{photo.note}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo view"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center bg-black/40 p-2 sm:p-4">
          <EditorialImage
            src={photo.src}
            alt={photo.title}
            fallbackTone="dark"
            className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
