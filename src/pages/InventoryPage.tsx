import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Layers, SearchX } from 'lucide-react';
import {
  DEDUPLICATED_CABINETS,
  SHELF_INVENTORY,
} from '../data/departmentalInventory';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryNameplate } from '../components/CategoryNameplate';
import { SearchBar } from '../components/SearchBar';
import { OrnamentalCorners } from '../components/OrnamentalFrame';
import { PageTransition } from '../components/PageTransition';

type InventoryTab = 'shelves' | 'cabinets';

export const InventoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<InventoryTab>('shelves');
  const [selectedShelfId, setSelectedShelfId] = useState<string>('all');
  const [selectedCabinetId, setSelectedCabinetId] = useState<string>('all');
  const [query, setQuery] = useState('');

  const totalShelfJars = useMemo(
    () => SHELF_INVENTORY.reduce((sum, s) => sum + s.entries.length, 0),
    []
  );
  const totalCabinetEntries = useMemo(
    () => DEDUPLICATED_CABINETS.reduce((sum, c) => sum + c.entries.length, 0),
    []
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredShelves = useMemo(() => {
    return SHELF_INVENTORY.filter(
      (s) => selectedShelfId === 'all' || s.id === selectedShelfId
    )
      .map((shelf) => {
        if (!normalizedQuery) return shelf;
        const entries = shelf.entries.filter((e) =>
          [
            e.recordedLabel,
            e.scientificName || '',
            e.group,
            e.explanation,
            e.note || '',
            shelf.title,
          ]
            .join(' ')
            .toLowerCase()
            .includes(normalizedQuery)
        );
        return { ...shelf, entries };
      })
      .filter((shelf) => shelf.entries.length > 0);
  }, [selectedShelfId, normalizedQuery]);

  const filteredCabinets = useMemo(() => {
    return DEDUPLICATED_CABINETS.filter(
      (c) => selectedCabinetId === 'all' || c.id === selectedCabinetId
    )
      .map((group) => {
        if (!normalizedQuery) return group;
        const entries = group.entries.filter((e) =>
          [
            e.name,
            e.scientificName || '',
            e.labelNote || '',
            e.explanation,
            group.title,
          ]
            .join(' ')
            .toLowerCase()
            .includes(normalizedQuery)
        );
        return { ...group, entries };
      })
      .filter((group) => group.entries.length > 0);
  }, [selectedCabinetId, normalizedQuery]);

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="wood-surface border-b-2 border-brass/50 py-14">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Departmental Inventory' },
            ]}
          />
          <p className="font-display text-xs uppercase tracking-[0.26em] text-brass-light">
            Official Museum Accession Register
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[0.06em] text-ivory sm:text-5xl">
            Departmental Specimen Inventory
          </h1>
          <div className="brass-rule my-5 max-w-xs" />
          <p className="max-w-3xl font-body text-sm leading-relaxed text-parchment/85 sm:text-base">
            Verbatim shelf-by-shelf jar catalogue and combined, deduplicated
            biological cabinet list across all three sets of cabinet photographs —
            complete with scientific names, original label notes, and zoological
            explanations.
          </p>

          {/* Compact Computed Totals */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'Shelf Jar Entries', value: totalShelfJars },
              { label: 'Recorded Shelves', value: SHELF_INVENTORY.length },
              { label: 'Deduplicated Taxa', value: totalCabinetEntries },
              { label: 'Cabinet Groups', value: DEDUPLICATED_CABINETS.length },
            ].map((stat) => (
              <div
                key={stat.label}
                className="mahogany-frame brass-double-frame rounded-[2px] px-4 py-4 text-center shadow-cabinet"
              >
                <p className="font-display text-2xl font-semibold text-brass-light sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-display text-[10px] uppercase tracking-[0.16em] text-parchment/85">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Inventory Ledger */}
      <section className="gallery-surface min-h-[65vh] py-10 sm:py-14">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          {/* Control Panel */}
          <div className="mahogany-frame brass-double-frame relative mb-8 space-y-5 rounded-[2px] p-5 shadow-cabinet">
            <OrnamentalCorners size="sm" colorClass="text-brass-light/65" />

            {/* Part I / Part II Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brass/25 pb-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('shelves')}
                  className={`inline-flex items-center gap-2 rounded-[2px] border px-4 py-2 font-display text-[11px] uppercase tracking-[0.15em] transition-all ${
                    activeTab === 'shelves'
                      ? 'brass-plate font-bold text-dark-wood shadow-brass-glow'
                      : 'border-brass/40 bg-dark-wood/75 text-parchment/85 hover:border-brass-light'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Part I · Shelf-by-Shelf ({totalShelfJars})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('cabinets')}
                  className={`inline-flex items-center gap-2 rounded-[2px] border px-4 py-2 font-display text-[11px] uppercase tracking-[0.15em] transition-all ${
                    activeTab === 'cabinets'
                      ? 'brass-plate font-bold text-dark-wood shadow-brass-glow'
                      : 'border-brass/40 bg-dark-wood/75 text-parchment/85 hover:border-brass-light'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Part II · Deduplicated Cabinets ({totalCabinetEntries})
                </button>
              </div>
            </div>

            {/* Filter Nameplates */}
            <div className="flex flex-wrap gap-2">
              {activeTab === 'shelves' ? (
                <>
                  <CategoryNameplate
                    label="All Shelves"
                    count={totalShelfJars}
                    active={selectedShelfId === 'all'}
                    onClick={() => setSelectedShelfId('all')}
                  />
                  {SHELF_INVENTORY.map((s) => (
                    <CategoryNameplate
                      key={s.id}
                      label={s.title}
                      count={s.entries.length}
                      active={selectedShelfId === s.id}
                      onClick={() =>
                        setSelectedShelfId(selectedShelfId === s.id ? 'all' : s.id)
                      }
                    />
                  ))}
                </>
              ) : (
                <>
                  <CategoryNameplate
                    label="All Cabinets"
                    count={totalCabinetEntries}
                    active={selectedCabinetId === 'all'}
                    onClick={() => setSelectedCabinetId('all')}
                  />
                  {DEDUPLICATED_CABINETS.map((c) => (
                    <CategoryNameplate
                      key={c.id}
                      label={c.title}
                      count={c.entries.length}
                      active={selectedCabinetId === c.id}
                      onClick={() =>
                        setSelectedCabinetId(
                          selectedCabinetId === c.id ? 'all' : c.id
                        )
                      }
                    />
                  ))}
                </>
              )}
            </div>

            {/* Parchment Search Bar */}
            <div className="pt-1">
              <SearchBar
                value={query}
                onChange={setQuery}
                placeholder="Search jar labels, scientific names, spellings, or explanations…"
              />
            </div>
          </div>

          {/* Part I: Shelf-by-Shelf View */}
          {activeTab === 'shelves' ? (
            filteredShelves.length === 0 ? (
              <div className="mahogany-frame brass-double-frame rounded-[2px] px-6 py-16 text-center shadow-cabinet">
                <SearchX className="mx-auto mb-3 h-10 w-10 text-brass-light/70" />
                <p className="font-heading text-xl text-ivory">
                  No matching jar entries found.
                </p>
              </div>
            ) : (
              <div className="space-y-10">
                {filteredShelves.map((shelf) => (
                  <motion.section
                    key={shelf.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="parchment-surface brass-double-frame relative rounded-[2px] p-5 shadow-frame sm:p-7"
                  >
                    <OrnamentalCorners size="sm" colorClass="text-brass-dark/70" />
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-walnut/40 pb-3">
                      <div>
                        <p className="font-display text-[10px] uppercase tracking-[0.22em] text-olive-dark">
                          Part I · Shelf Register
                        </p>
                        <h2 className="mt-0.5 font-heading text-2xl font-semibold text-ink">
                          {shelf.title}
                        </h2>
                        <p className="mt-1 font-body text-xs text-ink-muted">
                          {shelf.subtitle}
                        </p>
                      </div>
                      <span className="brass-plate rounded-[2px] px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em]">
                        {shelf.entries.length} Jars
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[680px] border-collapse text-left font-body text-xs text-ink">
                        <thead>
                          <tr className="border-b-2 border-mahogany/50 font-display text-[10px] uppercase tracking-[0.16em] text-mahogany">
                            <th className="py-2.5 pr-3">Jar #</th>
                            <th className="py-2.5 pr-3">Recorded Label</th>
                            <th className="py-2.5 pr-3">Scientific Name</th>
                            <th className="py-2.5 pr-3">Group / Taxon</th>
                            <th className="py-2.5">Scientific Explanation & Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-walnut/25">
                          {shelf.entries.map((entry) => (
                            <tr
                              key={`${shelf.id}-${entry.jarNumber}-${entry.recordedLabel}`}
                              className="transition-colors hover:bg-ivory/65"
                            >
                              <td className="py-2.5 pr-3 align-top font-display text-[11px] font-semibold text-mahogany">
                                {entry.jarNumber}
                              </td>
                              <td className="py-2.5 pr-3 align-top font-heading text-sm font-semibold text-ink">
                                {entry.recordedLabel}
                              </td>
                              <td className="py-2.5 pr-3 align-top font-serif text-sm italic text-mahogany">
                                {entry.scientificName || '—'}
                              </td>
                              <td className="py-2.5 pr-3 align-top">
                                <span className="inline-block rounded-[2px] border border-walnut/35 bg-ivory/75 px-2 py-0.5 font-display text-[9px] uppercase tracking-[0.1em] text-olive-dark">
                                  {entry.group}
                                </span>
                              </td>
                              <td className="py-2.5 align-top leading-relaxed text-ink">
                                <p>{entry.explanation}</p>
                                {entry.note && (
                                  <p className="mt-0.5 font-serif text-[11px] italic text-ink-muted">
                                    Note: {entry.note}
                                  </p>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.section>
                ))}
              </div>
            )
          ) : filteredCabinets.length === 0 ? (
            <div className="mahogany-frame brass-double-frame rounded-[2px] px-6 py-16 text-center shadow-cabinet">
              <SearchX className="mx-auto mb-3 h-10 w-10 text-brass-light/70" />
              <p className="font-heading text-xl text-ivory">
                No matching cabinet entries found.
              </p>
            </div>
          ) : (
            /* Part II: Combined & Deduplicated Cabinet List */
            <div className="space-y-10">
              {filteredCabinets.map((group) => (
                <motion.section
                  key={group.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="parchment-surface brass-double-frame relative rounded-[2px] p-5 shadow-frame sm:p-7"
                >
                  <OrnamentalCorners size="sm" colorClass="text-brass-dark/70" />
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-walnut/40 pb-3">
                    <div>
                      <p className="font-display text-[10px] uppercase tracking-[0.22em] text-olive-dark">
                        Part II · {group.scientificRank}
                      </p>
                      <h2 className="mt-0.5 font-heading text-2xl font-semibold text-ink">
                        {group.title}
                      </h2>
                      <p className="mt-1 font-body text-xs text-ink-muted">
                        {group.description}
                      </p>
                    </div>
                    <span className="brass-plate rounded-[2px] px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em]">
                      {group.entries.length} Entries
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {group.entries.map((item) => (
                      <article
                        key={`${group.id}-${item.name}`}
                        className="rounded-[2px] border border-walnut/35 bg-ivory/75 p-4 shadow-sm transition-colors hover:border-brass-dark hover:bg-ivory"
                      >
                        <h3 className="font-heading text-base font-semibold text-ink">
                          {item.name}
                        </h3>
                        {item.scientificName && (
                          <p className="font-serif text-sm italic text-mahogany">
                            {item.scientificName}
                          </p>
                        )}
                        {item.labelNote && (
                          <p className="mt-1 rounded-[2px] bg-parchment/90 px-2 py-0.5 font-serif text-[11px] italic text-ink-muted">
                            {item.labelNote}
                          </p>
                        )}
                        <p className="mt-2 font-body text-xs leading-relaxed text-ink">
                          {item.explanation}
                        </p>
                      </article>
                    ))}
                  </div>
                </motion.section>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
