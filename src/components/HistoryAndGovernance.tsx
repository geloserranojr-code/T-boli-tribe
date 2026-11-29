import { useState } from 'react';
import {
  GOVERNANCE_PILLARS,
  HISTORY_ERAS,
  PLATES,
  SOCIAL_CLASSES,
  type PlateAsset,
} from '../data/tboliMonograph';
import { ArchivalImage } from './ArchivalImage';

interface HistoryAndGovernanceProps {
  onInspectPlate: (plate: PlateAsset) => void;
}

export function HistoryAndGovernance({ onInspectPlate }: HistoryAndGovernanceProps) {
  const [activeEraId, setActiveEraId] = useState(HISTORY_ERAS[0].id);
  const activeEra = HISTORY_ERAS.find((era) => era.id === activeEraId) ?? HISTORY_ERAS[0];
  const highlandPlate = PLATES[5];

  return (
    <>
      {/* 01. History & Origins */}
      <section id="history" className="py-16 lg:py-24 border-b border-stone-200 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
              01. Historical Trajectory
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
              From Mythic Highland Origins to Ancestral Domain Recognition
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-stone-600">
              Never conquered by Spanish colonial expeditions, the T’boli sustained mountain autonomy for centuries before facing twentieth-century frontier resettlement and organizing for constitutional protection under Philippine law.
            </p>
          </div>

          {/* Interactive Timeline Rail */}
          <div
            role="tablist"
            aria-label="Historical Eras"
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-200 bg-[#F3EFE6]"
          >
            {HISTORY_ERAS.map((era) => {
              const isSelected = era.id === activeEra.id;
              return (
                <button
                  key={era.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveEraId(era.id)}
                  className={`text-left p-5 transition-colors border-b sm:border-b-0 sm:border-r last:border-r-0 last:border-b-0 border-stone-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7F1D1D] ${
                    isSelected
                      ? 'bg-[#FAFAF7] text-stone-950'
                      : 'text-stone-600 hover:bg-[#FAF7F1] hover:text-stone-900'
                  }`}
                >
                  <span className="block font-mono text-xs tabular-nums text-[#7F1D1D]">
                    {era.period}
                  </span>
                  <span className="mt-1.5 block font-serif text-base font-medium leading-snug">
                    {era.label.replace(/^\d+\s*·\s*/, '')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Era Asymmetric Reading Canvas */}
          <div
            role="tabpanel"
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-stone-500 pb-4 border-b border-stone-200">
                <span className="font-mono tabular-nums text-[#7F1D1D]">{activeEra.period}</span>
                <span aria-hidden="true">/</span>
                <span>Chronological Record</span>
              </div>

              <h3 className="mt-6 font-serif text-2xl sm:text-3xl font-medium text-stone-950">
                {activeEra.title}
              </h3>
              <p className="mt-4 text-base sm:text-[17px] leading-[1.75] text-stone-700 font-medium">
                {activeEra.summary}
              </p>

              <ul className="mt-6 space-y-4 border-t border-stone-200 pt-6">
                {activeEra.details.map((paragraph, idx) => (
                  <li key={idx} className="flex gap-4 text-[15px] leading-[1.75] text-stone-600">
                    <span className="font-mono text-xs text-stone-400 pt-1 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{paragraph}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-5 bg-[#F3EFE6] border border-stone-200">
                <p className="text-xs uppercase tracking-widest text-stone-500">
                  Turning Point
                </p>
                <p className="mt-1.5 font-serif text-base text-stone-900">
                  {activeEra.keyMilestone}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArchivalImage plate={highlandPlate} onInspect={onInspectPlate} />
              <div className="mt-6 pt-5 border-t border-stone-200">
                <p className="text-xs uppercase tracking-widest text-stone-500">
                  Ethnonym Note
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Early anthropological surveys sometimes spelled the name <em>Tagabili</em>, an exonym used by neighboring lowland groups. Contemporary elders and scholars affirm <strong>T’boli</strong>—derived from <em>Tau Bilil</em>, meaning &ldquo;people of the upland slopes.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 & 03. Social Classes & Political Organization */}
      <section id="society" className="py-16 lg:py-24 border-b border-stone-200 bg-[#F3EFE6]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Social Classes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-stone-300">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
                02. Social Stratification
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-950 tracking-tight">
                Fluid Tiers of Rank, Craft &amp; Reciprocity
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-stone-600">
                Traditional T’boli social organization recognized three strata anchored in heirloom wealth (<em>kimo</em>), kinship generosity, and mediation skill—yet lacked rigid caste barriers. Merit, weaving mastery, and ritual authority (<em>M’lago</em>) could elevate standing across generations.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {SOCIAL_CLASSES.map((tier) => (
                <article
                  key={tier.id}
                  className="bg-[#FAFAF7] border border-stone-200 p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-stone-500">
                      {tier.rank}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-medium text-stone-950">
                      {tier.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#7F1D1D]">{tier.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-stone-600">
                      {tier.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-stone-200">
                    <p className="text-[11px] uppercase tracking-widest text-stone-400">
                      Social Markers
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">{tier.markers}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Political Governance */}
          <div id="politics" className="pt-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
                  03. Political Organization &amp; Law
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-950 tracking-tight">
                  Customary Datu Leadership &amp; Restorative Justice
                </h2>
              </div>
              <p className="text-sm text-stone-600 max-w-md leading-relaxed">
                Authority in T’boli politics rests on consensus-building, hospitality, and restorative compensation rather than punitive coercion.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-stone-200 bg-[#FAFAF7]">
              {GOVERNANCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="p-6 border-b md:border-b-0 md:border-r last:border-r-0 last:border-b-0 border-stone-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-stone-400">
                      <span>{pillar.index}</span>
                      <span className="text-[#785616] truncate max-w-[180px]">
                        {pillar.mechanism}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-medium text-stone-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
