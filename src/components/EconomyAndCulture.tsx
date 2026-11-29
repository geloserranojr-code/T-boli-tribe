import { useState } from 'react';
import {
  CULTURE_TABS,
  ECONOMIC_PILLARS,
  PLATES,
  type PlateAsset,
} from '../data/tboliMonograph';
import { ArchivalImage } from './ArchivalImage';

interface EconomyAndCultureProps {
  onInspectPlate: (plate: PlateAsset) => void;
}

export function EconomyAndCulture({ onInspectPlate }: EconomyAndCultureProps) {
  const [activeCultureId, setActiveCultureId] = useState(CULTURE_TABS[0].id);
  const activeTab = CULTURE_TABS.find((t) => t.id === activeCultureId) ?? CULTURE_TABS[0];
  const activePlate = PLATES.find((p) => p.id === activeTab.plateId) ?? PLATES[1];

  const weaverPlate = PLATES[1];
  const brassPlate = PLATES[2];

  return (
    <>
      {/* 04. Economic Life & Craftsmanship */}
      <section id="economy" className="py-16 lg:py-24 border-b border-stone-200 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
                04. Economic Life &amp; Material Guilds
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
                Abaca Looms, Swidden Harvests &amp; Lost-Wax Metallurgy
              </h2>
              <p className="mt-4 text-base leading-[1.75] text-stone-600">
                The T’boli economy intertwines ecological subsistence with high-skill artisanal production. Rotational mountain farming and lake fisheries sustain households, while sacred T’nalak weaving and cast brassware generate heirloom wealth and contemporary fair-trade livelihoods.
              </p>

              <div className="mt-8 space-y-6">
                <ArchivalImage plate={weaverPlate} onInspect={onInspectPlate} />
                <ArchivalImage plate={brassPlate} onInspect={onInspectPlate} />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-stone-200 border-t border-b border-stone-200">
              {ECONOMIC_PILLARS.map((item) => (
                <div key={item.id} className="py-7 first:pt-6 last:pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                    <span className="font-mono text-[#7F1D1D]">{item.index}</span>
                    <span className="uppercase tracking-widest">{item.sector}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-stone-600">
                    {item.description}
                  </p>
                  <p className="mt-4 text-xs text-stone-500">
                    <span className="uppercase tracking-wider text-stone-700 font-medium">
                      Primary Outputs:
                    </span>{' '}
                    {item.keyOutputs}
                  </p>
                </div>
              ))}

              {/* Editorial Pull Quote */}
              <blockquote className="py-8 text-center px-4">
                <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-stone-800 max-w-2xl mx-auto">
                  &ldquo;When a weaver knots the abaca warp, she is not merely making cloth for market—she is braiding memory, dream, and forest into an heirloom.&rdquo;
                </p>
                <footer className="mt-3 text-xs uppercase tracking-widest text-stone-500">
                  Lake Sebu Weaving Cooperative Tradition · South Cotabato
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Culture & Living Traditions */}
      <section id="culture" className="py-16 lg:py-24 border-b border-stone-200 bg-[#F3EFE6]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-300">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
                05. Culture &amp; Living Traditions
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
                Textiles, Acoustic Bells, Dance &amp; the Gunu Bong
              </h2>
            </div>

            {/* Interactive Culture Tabs */}
            <div
              role="tablist"
              aria-label="Cultural traditions"
              className="flex flex-wrap gap-1 p-1 bg-[#EBE6DC] border border-stone-200 shrink-0"
            >
              {CULTURE_TABS.map((tab) => {
                const isActive = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCultureId(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F1D1D] ${
                      isActive
                        ? 'bg-[#FAFAF7] text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-6">
              <ArchivalImage plate={activePlate} onInspect={onInspectPlate} />
            </div>

            <div className="lg:col-span-6">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-stone-950">
                {activeTab.title}
              </h3>
              <p className="mt-3 text-base sm:text-[17px] leading-relaxed text-[#7F1D1D] font-medium">
                {activeTab.lead}
              </p>

              <div className="mt-5 space-y-4">
                {activeTab.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[15px] leading-[1.75] text-stone-600">
                    {p}
                  </p>
                ))}
              </div>

              <dl className="mt-8 border-t border-stone-300 divide-y divide-stone-200">
                {activeTab.elements.map((el) => (
                  <div
                    key={el.name}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                  >
                    <dt className="sm:col-span-4 font-serif text-base font-medium text-stone-900">
                      {el.name}
                    </dt>
                    <dd className="sm:col-span-8 text-sm leading-relaxed text-stone-600">
                      {el.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
