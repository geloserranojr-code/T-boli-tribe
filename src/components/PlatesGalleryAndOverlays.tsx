import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GLOSSARY_TERMS, PLATES, type PlateAsset } from '../data/tboliMonograph';
import { ArchivalImage } from './ArchivalImage';

interface PlatesGalleryProps {
  onInspectPlate: (plate: PlateAsset) => void;
}

export function PlatesGallery({ onInspectPlate }: PlatesGalleryProps) {
  return (
    <section id="plates" className="py-16 lg:py-24 bg-[#FAFAF7] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
              08. Photographic Exhibition
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
              Curated Visual Plates of the T’boli Highlands
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md leading-relaxed">
            Select any plate to inspect full archival notes, provenance context, and ethnographic descriptions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PLATES.map((plate) => (
            <div key={plate.id} className="flex flex-col">
              <ArchivalImage plate={plate} onInspect={onInspectPlate} />
              <div className="mt-3">
                <p className="text-xs text-stone-500">{plate.eraOrContext}</p>
                <h3 className="mt-1 font-serif text-lg font-medium text-stone-950">
                  {plate.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface PlateLightboxModalProps {
  plate: PlateAsset | null;
  onClose: () => void;
  onSelectPlate: (plate: PlateAsset) => void;
}

export function PlateLightboxModal({
  plate,
  onClose,
  onSelectPlate,
}: PlateLightboxModalProps) {
  useEffect(() => {
    if (!plate) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const idx = PLATES.findIndex((p) => p.id === plate.id);
        onSelectPlate(PLATES[(idx + 1) % PLATES.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = PLATES.findIndex((p) => p.id === plate.id);
        onSelectPlate(PLATES[(idx - 1 + PLATES.length) % PLATES.length]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [plate, onClose, onSelectPlate]);

  if (!plate) return null;

  const currentIdx = PLATES.findIndex((p) => p.id === plate.id);
  const prevPlate = PLATES[(currentIdx - 1 + PLATES.length) % PLATES.length];
  const nextPlate = PLATES[(currentIdx + 1) % PLATES.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={plate.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAFAF7] border border-stone-300 grid grid-cols-1 lg:grid-cols-12 overflow-hidden max-h-[90dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lg:col-span-8 bg-stone-900 flex items-center justify-center min-h-0">
          <img
            src={plate.src}
            alt={plate.title}
            referrerPolicy="no-referrer"
            className="w-full h-full max-h-[50dvh] lg:max-h-[82dvh] object-contain"
          />
        </div>

        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto overscroll-contain min-h-0">
          <div>
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-stone-200">
              <span className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
                {plate.plateNumber}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close plate viewer"
                className="inline-flex items-center justify-center w-9 h-9 border border-stone-300 text-stone-700 hover:bg-stone-900 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F1D1D]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="mt-5 font-serif text-2xl font-semibold text-stone-950">
              {plate.title}
            </h3>
            <p className="mt-1 text-xs text-stone-500">
              {plate.location} · {plate.eraOrContext}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-stone-700">
              {plate.curatorialNote}
            </p>

            <div className="mt-4 pt-4 border-t border-stone-200 space-y-1.5">
              <p className="font-serif italic text-xs text-stone-500 leading-relaxed">
                {plate.caption}
              </p>
              <p className="text-[11px] text-stone-400">{plate.attribution}</p>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-stone-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectPlate(prevPlate)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-stone-300 text-stone-800 hover:bg-stone-100 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <span className="font-mono text-xs text-stone-500 tabular-nums">
              {currentIdx + 1} / {PLATES.length}
            </span>
            <button
              type="button"
              onClick={() => onSelectPlate(nextPlate)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-stone-300 text-stone-800 hover:bg-stone-100 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GlossaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlossaryDrawer({ isOpen, onClose }: GlossaryDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Field Glossary of T'boli Terms"
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/50"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#FAFAF7] h-[100dvh] border-l border-stone-300 flex flex-col justify-between overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#7F1D1D]">
              Lexicon &amp; Reference
            </p>
            <h2 className="font-serif text-xl font-semibold text-stone-950">
              Field Glossary of T’boli Terms
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            className="inline-flex items-center justify-center w-9 h-9 border border-stone-300 text-stone-700 hover:bg-stone-900 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-4 divide-y divide-stone-200">
          {GLOSSARY_TERMS.map((item) => (
            <div key={item.term} className="py-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-lg font-medium text-stone-950">{item.term}</h3>
                <span className="text-xs text-stone-500">{item.category}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{item.meaning}</p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-stone-200 bg-[#F3EFE6] text-xs text-stone-600 leading-relaxed">
          Compiled from Philippine ethnographic records, NCCA Living Treasures documentation, and Lake Sebu oral heritage literature.
        </div>
      </aside>
    </div>
  );
}

export function MonographFooter() {
  return (
    <footer className="bg-[#FAFAF7] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-lg font-semibold text-stone-950">T’boli Monograph</p>
          <p className="mt-1 text-xs text-stone-500">
            An educational cultural archive honoring the Indigenous T’boli peoples of South Cotabato, Mindanao.
          </p>
          <p className="mt-2 text-xs font-medium text-stone-700 tracking-wide">
            Created by <span className="text-stone-950">ANGELO JR. M. SERRANO</span>{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-[#7F1D1D]">BSES-4A</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-stone-600">
          <a href="#history" className="hover:text-stone-950 hover:underline underline-offset-4">
            History
          </a>
          <a href="#society" className="hover:text-stone-950 hover:underline underline-offset-4">
            Society &amp; Law
          </a>
          <a href="#economy" className="hover:text-stone-950 hover:underline underline-offset-4">
            Economy
          </a>
          <a href="#culture" className="hover:text-stone-950 hover:underline underline-offset-4">
            Culture
          </a>
          <a href="#religion" className="hover:text-stone-950 hover:underline underline-offset-4">
            Deities
          </a>
          <a href="#issues" className="hover:text-stone-950 hover:underline underline-offset-4">
            Current Issues
          </a>
        </div>
      </div>
    </footer>
  );
}
