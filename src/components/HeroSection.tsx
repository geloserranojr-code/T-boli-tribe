import { ArrowDownRight, Images } from 'lucide-react';
import { OVERVIEW_METRICS, PLATES, type PlateAsset } from '../data/tboliMonograph';
import { ArchivalImage } from './ArchivalImage';

interface HeroSectionProps {
  onInspectPlate: (plate: PlateAsset) => void;
}

export function HeroSection({ onInspectPlate }: HeroSectionProps) {
  const heroPlate = PLATES[0];

  return (
    <section id="top" className="border-b border-stone-200 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Top quiet editorial metadata */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs tracking-widest uppercase text-stone-500 pb-6 border-b border-stone-200">
          <div className="flex flex-wrap items-center gap-2">
            <span>Ethnographic Monograph</span>
            <span aria-hidden="true">·</span>
            <span>South Cotabato, Mindanao</span>
            <span aria-hidden="true">·</span>
            <span>Lake Sebu &amp; Tiruray Highlands</span>
          </div>
          <div className="flex items-center gap-2 text-stone-700 font-medium">
            <span>ANGELO JR. M. SERRANO</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#7F1D1D]">BSES-4A</span>
          </div>
        </div>

        {/* 2-Column Stretched Split */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] font-semibold text-stone-950 tracking-tight">
                The T’boli Peoples: Dreamweavers of the Southern Highlands
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-stone-700 max-w-xl first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#7F1D1D]">
                Inhabiting the mist-wrapped basins of Lake Sebu, Seloton, and Lahit in South Cotabato, the T’boli stand among the enduring Lumad peoples of Mindanao—renowned for sacred T’nalak abaca textiles, lost-wax brass metallurgy, oral epics, and a living animist cosmology.
              </p>
            </div>

            <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center gap-4">
              <a
                href="#history"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#7F1D1D] text-stone-50 hover:bg-stone-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F1D1D] focus-visible:ring-offset-2"
              >
                <span>Begin Monograph</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#plates"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-stone-300 text-stone-800 hover:border-stone-900 hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
              >
                <Images className="w-4 h-4" aria-hidden="true" />
                <span>View All 6 Plates</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col min-h-0">
            <ArchivalImage
              plate={heroPlate}
              onInspect={onInspectPlate}
              className="h-full flex flex-col justify-between"
              frameClassName="flex-1 min-h-0"
              imageClassName="lg:h-full"
            />
          </div>
        </div>

        {/* Full-Width 4-Column Ethnographic Key Strip */}
        <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-stone-300 pt-6 gap-6">
          {OVERVIEW_METRICS.map((item) => (
            <div key={item.label} className="sm:border-r sm:last:border-r-0 border-stone-200 sm:pr-6">
              <dt className="text-xs uppercase tracking-widest text-stone-500">{item.label}</dt>
              <dd className="mt-1.5 font-serif text-xl font-medium text-stone-950 tabular-nums">
                {item.value}
              </dd>
              <dd className="mt-0.5 text-xs text-stone-500">{item.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
