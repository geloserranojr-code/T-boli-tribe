import { useState } from 'react';
import { CURRENT_ISSUES, DEITIES } from '../data/tboliMonograph';

export function ReligionAndIssues() {
  const [selectedDeityId, setSelectedDeityId] = useState(DEITIES[0].id);
  const activeDeity = DEITIES.find((d) => d.id === selectedDeityId) ?? DEITIES[0];

  return (
    <>
      {/* 06. Religious Aspects & Deities */}
      <section id="religion" className="py-16 lg:py-24 border-b border-stone-200 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-200">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
                06. Cosmology, Animism &amp; Deities
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight">
                A Sacred Universe of Celestial Creators, Guardians &amp; Spirits
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-4 text-[15px] leading-[1.75] text-stone-600">
              <p>
                Traditional T’boli spirituality understands the cosmos as layered and animated by both supreme deities and localized spirits. Every mountain ridge, river bend, abaca grove, and heirloom holds a guardian <em>Fu</em> (&ldquo;owner/lord&rdquo;), while capricious <em>Busao</em> spirits must be respectfully appeased through <em>desu</em> offerings of betel nut, rice, and poultry led by a ritual specialist (<em>M’lago</em> or <em>T’u</em>).
              </p>
              <p>
                While many contemporary T’boli practice Christianity (Roman Catholic or Evangelical denominations introduced in the 20th century), traditional reverence for <em>Fu Dalu</em>, <em>Muhen</em> bird omens, and ancestral stewardship continues to shape daily ethics and artistic life.
              </p>
            </div>
          </div>

          {/* Interactive Pantheon Directory */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-4">
                Select a Deity or Sacred Presence ({DEITIES.length} Entries)
              </p>
              <div
                role="listbox"
                aria-label="T'boli Deities and Sacred Spirits"
                className="border border-stone-200 divide-y divide-stone-200 bg-[#FAFAF7]"
              >
                {DEITIES.map((deity, index) => {
                  const isSelected = deity.id === activeDeity.id;
                  return (
                    <button
                      key={deity.id}
                      role="option"
                      type="button"
                      aria-selected={isSelected}
                      onClick={() => setSelectedDeityId(deity.id)}
                      className={`w-full text-left px-5 py-4 transition-colors flex items-baseline justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7F1D1D] ${
                        isSelected
                          ? 'bg-[#7F1D1D] text-stone-50'
                          : 'hover:bg-[#F3EFE6] text-stone-900'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block font-serif text-base font-medium truncate">
                          {deity.name}
                        </span>
                        <span
                          className={`block text-xs mt-0.5 truncate ${
                            isSelected ? 'text-stone-200' : 'text-stone-500'
                          }`}
                        >
                          {deity.domain}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isSelected ? 'text-stone-200' : 'text-stone-400'
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F3EFE6] border border-stone-200 p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#7F1D1D] pb-4 border-b border-stone-300">
                <span>Sacred Cosmology Profile</span>
                <span aria-hidden="true">·</span>
                <span className="text-stone-600">{activeDeity.realm}</span>
              </div>

              <h3 className="mt-6 font-serif text-3xl sm:text-4xl font-semibold text-stone-950">
                {activeDeity.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#785616]">{activeDeity.role}</p>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.8] text-stone-700">
                {activeDeity.narrative}
              </p>

              <dl className="mt-8 pt-6 border-t border-stone-300 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-stone-500">
                    Cosmological Domain
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-stone-900">
                    {activeDeity.domain}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-stone-500">
                    Ritual &amp; Offering Practice
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-stone-700">
                    {activeDeity.ritualAssociation}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 07. Contemporary Issues Faced */}
      <section id="issues" className="py-16 lg:py-24 border-b border-stone-200 bg-[#18181B] text-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#D9A05B]">
              07. Contemporary Challenges &amp; Sovereignty
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              Pressures Confronting the T’boli Today
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-stone-300">
              Even with legal protections under the 1997 Indigenous Peoples’ Rights Act, T’boli communities navigate interlocking threats to ancestral watersheds, freshwater food systems, cultural intellectual property, and generational transmission.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CURRENT_ISSUES.map((issue) => (
              <article
                key={issue.id}
                className="border border-stone-800 bg-[#202024] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-4 border-b border-stone-800">
                    <span className="font-mono text-[#D9A05B]">
                      {issue.index} / {issue.category}
                    </span>
                    <span className="text-stone-400">{issue.severityLabel}</span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium text-white tracking-wide">
                    {issue.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-stone-300">
                    {issue.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-800">
                  <p className="text-xs uppercase tracking-widest text-stone-400">
                    Community Action &amp; Resilience
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-200">
                    {issue.communityResponse}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
