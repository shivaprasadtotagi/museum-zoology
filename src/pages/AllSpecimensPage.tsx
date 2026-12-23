import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SPECIMENS } from '../data/specimens';
import {
  getSpecimenCountForCategory,
  getUniqueClasses,
  getUniquePhyla,
  getUniquePreservationMethods,
} from '../utils/museum';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel } from '../components/FilterPanel';
import { SpecimenCard } from '../components/SpecimenCard';
import { CategoryNameplate } from '../components/CategoryNameplate';
import { OrnamentalCorners } from '../components/OrnamentalFrame';
import { PageTransition } from '../components/PageTransition';

export const AllSpecimensPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPhylum, setSelectedPhylum] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedPreservation, setSelectedPreservation] = useState('');
  const [sortOrder, setSortOrder] = useState<'name-asc' | 'name-desc' | 'id-asc'>(
    'name-asc'
  );
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  React.useEffect(() => {
    const paramQ = searchParams.get('q') || '';
    if (paramQ !== query) {
      setQuery(paramQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const phyla = useMemo(() => getUniquePhyla(SPECIMENS), []);
  const classes = useMemo(() => getUniqueClasses(SPECIMENS), []);
  const preservationMethods = useMemo(
    () => getUniquePreservationMethods(SPECIMENS),
    []
  );

  const categoryMap = useMemo(
    () => new Map(CATEGORIES.map((c) => [c.id, c.name])),
    []
  );

  const animaliaCategories = useMemo(
    () => CATEGORIES.filter((c) => c.rankNote === 'Formal Phylum'),
    []
  );
  const teachingCategories = useMemo(
    () => CATEGORIES.filter((c) => c.rankNote === 'Traditional Teaching Grouping'),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return SPECIMENS.filter((s) => {
      if (selectedCategory && s.categoryId !== selectedCategory) return false;
      if (selectedPhylum && s.taxonomy.phylum !== selectedPhylum) return false;
      if (selectedClass && s.taxonomy.class !== selectedClass) return false;
      if (
        selectedPreservation &&
        s.preservationMethod !== selectedPreservation
      ) {
        return false;
      }

      if (!q) return true;
      const haystack = [
        s.commonName,
        s.scientificName,
        s.id,
        s.taxonomy.kingdom,
        s.taxonomy.phylum,
        s.taxonomy.subphylum || '',
        s.taxonomy.class,
        s.taxonomy.order,
        s.taxonomy.family,
        s.taxonomy.genus,
        s.taxonomy.species,
        ...s.tags,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    }).sort((a, b) => {
      if (sortOrder === 'name-asc') return a.commonName.localeCompare(b.commonName);
      if (sortOrder === 'name-desc') return b.commonName.localeCompare(a.commonName);
      return a.id.localeCompare(b.id);
    });
  }, [query, selectedCategory, selectedPhylum, selectedClass, selectedPreservation, sortOrder]);

  const hasActiveFilters = Boolean(
    query.trim() ||
      selectedCategory ||
      selectedPhylum ||
      selectedClass ||
      selectedPreservation
  );

  const clearFilters = () => {
    setQuery('');
    setSelectedCategory('');
    setSelectedPhylum('');
    setSelectedClass('');
    setSelectedPreservation('');
    setSortOrder('name-asc');
    setSearchParams({}, { replace: true });
  };

  return (
    <PageTransition>
      {/* Header Hall */}
      <section className="wood-surface border-b-2 border-brass/50 py-14">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'All Specimens' }]}
          />
          <p className="font-display text-xs uppercase tracking-[0.26em] text-brass-light">
            The Naturalist’s Inventory
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[0.06em] text-ivory sm:text-5xl">
            Specimen Cabinet Gallery
          </h1>
          <div className="brass-rule my-5 max-w-xs" />
          <p className="max-w-3xl font-body text-sm leading-relaxed text-parchment/85 sm:text-base">
            Explore {SPECIMENS.length} individually framed zoological exhibits.
            Filter using the engraved brass nameplates below, separating formal
            Animalia phyla from traditional educational groupings.
          </p>
        </div>
      </section>

      {/* Main Gallery Hall */}
      <section className="gallery-surface min-h-[65vh] py-10 sm:py-14">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          {/* Antique Brass Nameplate Category Filter Strip */}
          <div className="mahogany-frame brass-double-frame relative mb-8 rounded-[2px] p-5 shadow-cabinet">
            <OrnamentalCorners size="sm" colorClass="text-brass-light/65" />

            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-[10px] uppercase tracking-[0.22em] text-brass-light">
                Formal Animalia Phyla & Groups
              </span>
              <span className="font-serif text-xs italic text-parchment/70">
                Select any engraved brass nameplate to filter cabinets
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <CategoryNameplate
                label="All Specimens"
                count={SPECIMENS.length}
                active={selectedCategory === ''}
                onClick={() => setSelectedCategory('')}
              />
              {animaliaCategories.map((cat) => (
                <CategoryNameplate
                  key={cat.id}
                  label={cat.name}
                  count={getSpecimenCountForCategory(SPECIMENS, cat.id)}
                  active={selectedCategory === cat.id}
                  onClick={() =>
                    setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)
                  }
                  note={cat.rankNote}
                />
              ))}
            </div>

            {/* Separate Traditional Educational Collection */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-brass/25 pt-3.5">
              <span className="mr-1 font-display text-[9px] uppercase tracking-[0.2em] text-parchment/75">
                Traditional Teaching Collection:
              </span>
              {teachingCategories.map((cat) => (
                <CategoryNameplate
                  key={cat.id}
                  label={cat.name}
                  count={getSpecimenCountForCategory(SPECIMENS, cat.id)}
                  active={selectedCategory === cat.id}
                  onClick={() =>
                    setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)
                  }
                  note={cat.rankNote}
                />
              ))}
            </div>
          </div>

          {/* Search & Fine Filters Parchment Ledger */}
          <div className="parchment-surface relative mb-8 space-y-4 rounded-[2px] border-2 border-brass/50 p-5 shadow-parchment">
            <SearchBar value={query} onChange={handleQueryChange} />
            <FilterPanel
              phyla={phyla}
              classes={classes}
              preservationMethods={preservationMethods}
              selectedPhylum={selectedPhylum}
              selectedClass={selectedClass}
              selectedPreservation={selectedPreservation}
              sortOrder={sortOrder}
              viewMode={viewMode}
              onPhylumChange={setSelectedPhylum}
              onClassChange={setSelectedClass}
              onPreservationChange={setSelectedPreservation}
              onSortChange={setSortOrder}
              onViewChange={setViewMode}
              onClear={clearFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>

          {/* Results Count */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-brass/25 pb-3">
            <p className="font-display text-xs uppercase tracking-[0.18em] text-brass-light">
              Displaying <span className="font-bold text-ivory">{filtered.length}</span>{' '}
              of {SPECIMENS.length} Demonstration Cabinets
            </p>
            {selectedCategory && (
              <span className="font-serif text-sm italic text-parchment/80">
                Active Gallery: {categoryMap.get(selectedCategory)}
              </span>
            )}
          </div>

          {/* Empty State */}
          {filtered.length === 0 ? (
            <div className="mahogany-frame brass-double-frame rounded-[2px] px-6 py-16 text-center shadow-cabinet">
              <SearchX
                className="mx-auto mb-4 h-10 w-10 text-brass-light/70"
                aria-hidden="true"
              />
              <h2 className="font-heading text-2xl font-semibold text-ivory">
                No Matching Cabinets Found
              </h2>
              <p className="mx-auto mt-2 max-w-md font-body text-sm text-parchment/80">
                No exhibits in the archive match your active filter combination.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="brass-plate mt-6 rounded-[2px] px-6 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Reset Catalogue Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <motion.div
              key={`${selectedCategory}-${selectedPhylum}-${selectedClass}-${selectedPreservation}-${sortOrder}`}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filtered.map((specimen, idx) => (
                <SpecimenCard
                  key={specimen.id}
                  specimen={specimen}
                  categoryName={categoryMap.get(specimen.categoryId)}
                  view="grid"
                  index={idx}
                />
              ))}
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filtered.map((specimen, idx) => (
                <SpecimenCard
                  key={specimen.id}
                  specimen={specimen}
                  categoryName={categoryMap.get(specimen.categoryId)}
                  view="list"
                  index={idx}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
