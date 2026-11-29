import { useState } from 'react';
import { Expand } from 'lucide-react';
import type { PlateAsset } from '../data/tboliMonograph';

interface ArchivalImageProps {
  plate: PlateAsset;
  className?: string;
  frameClassName?: string;
  imageClassName?: string;
  showCaption?: boolean;
  onInspect?: (plate: PlateAsset) => void;
}

export function ArchivalImage({
  plate,
  className = '',
  frameClassName = '',
  imageClassName = '',
  showCaption = true,
  onInspect,
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`group ${className}`}>
      <div className={`relative overflow-hidden bg-[#EBE6DC] border border-stone-200 ${frameClassName}`}>
        {!hasError ? (
          <img
            src={plate.src}
            alt={plate.title}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
              plate.objectPosition ?? 'object-center'
            } ${
              plate.aspect === '16/9' ? 'aspect-[16/9]' : 'aspect-[4/3]'
            } ${imageClassName}`}
          />
        ) : (
          <div
            className={`w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EBE6DC] via-[#F4F0E8] to-[#E2DACB] ${
              plate.aspect === '16/9' ? 'aspect-[16/9]' : 'aspect-[4/3]'
            } ${imageClassName}`}
          >
            <svg
              viewBox="0 0 64 64"
              className="w-10 h-10 text-stone-400 mb-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              aria-hidden="true"
            >
              <rect x="8" y="12" width="48" height="40" rx="1" />
              <path d="M14 44l12-13 10 10 6-6 8 9" />
              <circle cx="24" cy="24" r="3" />
            </svg>
            <p className="font-mono text-[11px] uppercase tracking-widest text-stone-500">
              {plate.plateNumber}
            </p>
            <p className="font-serif text-base text-stone-800 mt-1">{plate.title}</p>
            <p className="text-xs text-stone-500 mt-1">{plate.location}</p>
          </div>
        )}

        {onInspect && !hasError && (
          <button
            type="button"
            onClick={() => onInspect(plate)}
            aria-label={`Inspect ${plate.title}`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-950/80 text-stone-50 text-xs font-medium tracking-wide backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 hover:bg-[#7F1D1D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Expand className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Inspect Plate</span>
          </button>
        )}
      </div>

      {showCaption && (
        <figcaption className="mt-2.5 border-b border-stone-200/70 pb-2.5">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-serif italic text-xs sm:text-[13px] text-stone-600 leading-relaxed">
              {plate.caption}
            </p>
            <span className="font-mono text-[11px] text-stone-400 whitespace-nowrap shrink-0">
              {plate.plateNumber}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-stone-400">{plate.attribution}</p>
        </figcaption>
      )}
    </figure>
  );
}
