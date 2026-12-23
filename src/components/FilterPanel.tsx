import React from 'react';
import { LayoutGrid, List, RotateCcw } from 'lucide-react';

interface FilterPanelProps {
  phyla: string[];
  classes: string[];
  preservationMethods: string[];
  selectedPhylum: string;
  selectedClass: string;
  selectedPreservation: string;
  sortOrder: 'name-asc' | 'name-desc' | 'id-asc';
  viewMode: 'grid' | 'list';
  onPhylumChange: (val: string) => void;
  onClassChange: (val: string) => void;
  onPreservationChange: (val: string) => void;
  onSortChange: (val: 'name-asc' | 'name-desc' | 'id-asc') => void;
  onViewChange: (mode: 'grid' | 'list') => void;
  onClear: () => void;
  hasActiveFilters: boolean;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  phyla,
  classes,
  preservationMethods,
  selectedPhylum,
  selectedClass,
  selectedPreservation,
  sortOrder,
  viewMode,
  onPhylumChange,
  onClassChange,
  onPreservationChange,
  onSortChange,
  onViewChange,
  onClear,
  hasActiveFilters,
}) => {
  const selectClasses =
    'w-full rounded-sm border border-walnut/50 bg-ivory/90 px-3 py-2 font-body text-xs text-dark-wood shadow-inner focus:border-brass-dark focus:outline-none';

  return (
    <div className="space-y-4 border-t border-walnut/30 pt-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.16em] text-mahogany">
            Phylum
          </span>
          <select
            value={selectedPhylum}
            onChange={(e) => onPhylumChange(e.target.value)}
            className={selectClasses}
          >
            <option value="">All Phyla</option>
            {phyla.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.16em] text-mahogany">
            Class
          </span>
          <select
            value={selectedClass}
            onChange={(e) => onClassChange(e.target.value)}
            className={selectClasses}
          >
            <option value="">All Classes</option>
            {classes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.16em] text-mahogany">
            Preservation Method
          </span>
          <select
            value={selectedPreservation}
            onChange={(e) => onPreservationChange(e.target.value)}
            className={selectClasses}
          >
            <option value="">All Methods</option>
            {preservationMethods.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.16em] text-mahogany">
            Sort Catalogue
          </span>
          <select
            value={sortOrder}
            onChange={(e) =>
              onSortChange(e.target.value as 'name-asc' | 'name-desc' | 'id-asc')
            }
            className={selectClasses}
          >
            <option value="name-asc">Alphabetical (A – Z)</option>
            <option value="name-desc">Alphabetical (Z – A)</option>
            <option value="id-asc">Specimen ID</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 rounded-sm border border-mahogany/50 bg-parchment-dark px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.14em] text-dark-wood transition-colors hover:bg-mahogany hover:text-ivory"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear Filters
            </button>
          )}
        </div>

        <div
          className="inline-flex rounded-sm border border-walnut/50 bg-ivory/75 p-0.5"
          role="group"
          aria-label="Catalogue view mode"
        >
          <button
            type="button"
            onClick={() => onViewChange('grid')}
            className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1 font-display text-[10px] uppercase tracking-[0.14em] transition-colors ${
              viewMode === 'grid'
                ? 'bg-dark-wood text-brass-light'
                : 'text-ink-muted hover:text-dark-wood'
            }`}
            aria-pressed={viewMode === 'grid'}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Grid
          </button>
          <button
            type="button"
            onClick={() => onViewChange('list')}
            className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1 font-display text-[10px] uppercase tracking-[0.14em] transition-colors ${
              viewMode === 'list'
                ? 'bg-dark-wood text-brass-light'
                : 'text-ink-muted hover:text-dark-wood'
            }`}
            aria-pressed={viewMode === 'list'}
          >
            <List className="h-3.5 w-3.5" />
            List
          </button>
        </div>
      </div>
    </div>
  );
};
