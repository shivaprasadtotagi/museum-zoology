import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SPECIMENS } from '../data/specimens';
import {
  getSpecimenCountForCategory,
  getSpecimenCountForSubcategory,
} from '../utils/museum';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryCard } from '../components/CategoryCard';
import { SpecimenCard } from '../components/SpecimenCard';
import { CategoryNameplate } from '../components/CategoryNameplate';
import { OrnamentalCorners } from '../components/OrnamentalFrame';
import { PageTransition } from '../components/PageTransition';
import { SafeImage } from '../components/SafeImage';

export const CollectionsPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [activeSubcategory, setActiveSubcategory] = useState<string>('all');

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.slug === categorySlug),
    [categorySlug]
  );

  React.useEffect(() => {
    setActiveSubcategory('all');
  }, [categorySlug]);

  const filteredSpecimens = useMemo(() => {
    if (!activeCategory) return [];
    return SPECIMENS.filter((s) => {
      if (s.categoryId !== activeCategory.id) return false;
      if (activeSubcategory === 'all') return true;
      return s.subcategoryId === activeSubcategory;
    });
  }, [activeCategory, activeSubcategory]);

  if (categorySlug && !activeCategory) {
    return (
      <PageTransition>
        <div className="gallery-surface flex min-h-[60vh] flex-col items-center justify-center px-6 py-20 text-center">
          <h1 className="font-display text-2xl text-brass-light">Cabinet Not Found</h1>
          <Link
            to="/collections"
            className="brass-plate mt-6 inline-flex items-center gap-2 rounded-[2px] px-5 py-2.5 font-display text-xs uppercase tracking-[0.16em]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Collections
          </Link>
        </div>
      </PageTransition>
    );
  }

  if (activeCategory) {
    return (
      <PageTransition>
        <section className="wood-surface border-b-2 border-brass/50 py-14">
          <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Collections', to: '/collections' },
                { label: activeCategory.name },
              ]}
            />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="mahogany-frame brass-double-frame relative rounded-[2px] p-2.5 shadow-frame">
                  <OrnamentalCorners size="sm" colorClass="text-brass-light/80" />
                  <SafeImage
                    src={activeCategory.image}
                    categoryId={activeCategory.id}
                    alt={`${activeCategory.name} plate`}
                    className="aspect-[4/3] w-full rounded-[2px] object-cover"
                  />
                  <p className="mt-2 text-center font-body text-[10px] text-parchment/70">
                    {activeCategory.imageAttribution}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  <span className="brass-plate rounded-[2px] px-3 py-0.5 font-display text-[10px] font-semibold uppercase tracking-[0.18em]">
                    {activeCategory.cabinetNumber}
                  </span>
                  <span className="rounded-[2px] border border-brass/45 bg-dark-wood/80 px-2.5 py-0.5 font-display text-[10px] uppercase tracking-[0.14em] text-brass-light">
                    {activeCategory.rankNote}
                  </span>
                </div>

                <h1 className="font-display text-3xl font-semibold tracking-[0.06em] text-ivory sm:text-5xl">
                  {activeCategory.name}
                </h1>
                <p className="mt-1 font-serif text-xl italic text-brass-light">
                  {activeCategory.scientificName}
                </p>
                <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-parchment/90 sm:text-base">
                  {activeCategory.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeCategory.keyTraits.map((trait) => (
                    <div
                      key={trait}
                      className="flex items-start gap-2 font-body text-xs text-parchment/85"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brass" />
                      <span>{trait}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="gallery-surface min-h-[55vh] py-14 sm:py-16">
          <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-brass/25 pb-5">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-ivory">
                  Specimens in {activeCategory.name}
                </h2>
                <p className="font-serif text-sm italic text-parchment/75">
                  Showing {filteredSpecimens.length} individually framed demonstration{' '}
                  {filteredSpecimens.length === 1 ? 'cabinet' : 'cabinets'}
                </p>
              </div>
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.16em] text-brass-light hover:text-ivory"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                All Cabinets
              </Link>
            </div>

            {activeCategory.subcategories &&
              activeCategory.subcategories.length > 0 && (
                <div className="mb-8 flex flex-wrap gap-2">
                  <CategoryNameplate
                    label="All"
                    count={getSpecimenCountForCategory(SPECIMENS, activeCategory.id)}
                    active={activeSubcategory === 'all'}
                    onClick={() => setActiveSubcategory('all')}
                  />
                  {activeCategory.subcategories.map((sub) => (
                    <CategoryNameplate
                      key={sub.id}
                      label={sub.name}
                      count={getSpecimenCountForSubcategory(
                        SPECIMENS,
                        activeCategory.id,
                        sub.id
                      )}
                      active={activeSubcategory === sub.id}
                      onClick={() => setActiveSubcategory(sub.id)}
                      note={sub.scientificName}
                    />
                  ))}
                </div>
              )}

            <motion.div
              key={`${activeCategory.id}-${activeSubcategory}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filteredSpecimens.map((specimen, idx) => (
                <SpecimenCard
                  key={specimen.id}
                  specimen={specimen}
                  categoryName={activeCategory.name}
                  index={idx}
                />
              ))}
            </motion.div>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="wood-surface border-b-2 border-brass/50 py-14 sm:py-16">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Collections' }]}
          />
          <p className="font-display text-xs uppercase tracking-[0.26em] text-brass-light">
            Exhibition Hall
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[0.06em] text-ivory sm:text-5xl">
            Taxonomic Collections
          </h1>
          <div className="brass-rule my-5 max-w-xs" />
          <p className="max-w-3xl font-body text-sm leading-relaxed text-parchment/85 sm:text-base">
            Select any carved mahogany cabinet to enter its exhibition room and
            examine its preserved zoological specimens.
          </p>
        </div>
      </section>

      <section className="gallery-surface py-14 sm:py-20">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {CATEGORIES.map((category, idx) => (
              <CategoryCard
                key={category.id}
                category={category}
                specimenCount={getSpecimenCountForCategory(SPECIMENS, category.id)}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
