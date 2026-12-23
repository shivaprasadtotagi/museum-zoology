import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Dna,
  FlaskConical,
  Globe,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SPECIMENS } from '../data/specimens';
import { getRelatedSpecimens } from '../utils/museum';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SpecimenGallery } from '../components/SpecimenGallery';
import { TaxonomyTree } from '../components/TaxonomyTree';
import { SpecimenCard } from '../components/SpecimenCard';
import { OrnamentalCorners } from '../components/OrnamentalFrame';
import { PageTransition } from '../components/PageTransition';

export const SpecimenDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const currentIndex = SPECIMENS.findIndex((s) => s.slug === slug);
  const specimen = currentIndex >= 0 ? SPECIMENS[currentIndex] : undefined;

  if (!specimen) {
    return (
      <PageTransition>
        <div className="gallery-surface flex min-h-[60vh] flex-col items-center justify-center px-6 py-20 text-center">
          <h1 className="font-display text-2xl text-brass-light">
            Specimen Record Not Found
          </h1>
          <Link
            to="/specimens"
            className="brass-plate mt-6 inline-flex items-center gap-2 rounded-[2px] px-5 py-2.5 font-display text-xs uppercase tracking-[0.16em]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to All Specimens
          </Link>
        </div>
      </PageTransition>
    );
  }

  const category = CATEGORIES.find((c) => c.id === specimen.categoryId);
  const prevSpecimen =
    SPECIMENS[(currentIndex - 1 + SPECIMENS.length) % SPECIMENS.length];
  const nextSpecimen = SPECIMENS[(currentIndex + 1) % SPECIMENS.length];
  const related = getRelatedSpecimens(specimen, SPECIMENS, 4);

  const conservationBadgeColor = (status: string) => {
    if (status.includes('Endangered')) {
      return 'border-red-900/45 bg-red-950/15 text-red-950';
    }
    if (status.includes('Vulnerable') || status.includes('Near Threatened')) {
      return 'border-amber-900/45 bg-amber-950/15 text-amber-950';
    }
    if (status.includes('Least Concern')) {
      return 'border-olive/50 bg-olive/15 text-olive-dark';
    }
    return 'border-walnut/40 bg-parchment-dark text-ink-muted';
  };

  return (
    <PageTransition>
      <section className="wood-surface border-b-2 border-brass/50 py-8">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Collections', to: '/collections' },
              ...(category
                ? [{ label: category.name, to: `/collections/${category.slug}` }]
                : []),
              { label: specimen.commonName },
            ]}
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2.5">
                <span className="brass-plate rounded-[2px] px-3 py-0.5 font-display text-[11px] font-semibold tracking-[0.14em]">
                  {specimen.id}
                </span>
                {category && (
                  <span className="rounded-[2px] border border-brass/45 bg-dark-wood/80 px-2.5 py-0.5 font-display text-[10px] uppercase tracking-[0.14em] text-brass-light">
                    {category.name}
                  </span>
                )}
                {specimen.magnification && (
                  <span className="rounded-[2px] border border-brass-light/50 bg-mahogany px-2.5 py-0.5 font-serif text-xs italic text-brass-light">
                    {specimen.magnification}
                  </span>
                )}
              </div>
              <h1 className="font-display text-3xl font-semibold tracking-[0.04em] text-ivory sm:text-4xl">
                {specimen.commonName}
              </h1>
              <p className="mt-1 font-serif text-xl italic text-brass-light sm:text-2xl">
                {specimen.scientificName}
              </p>
            </div>

            {category && (
              <Link
                to={`/collections/${category.slug}`}
                className="inline-flex items-center gap-2 rounded-[2px] border border-brass/55 bg-mahogany/70 px-4 py-2 font-display text-[10px] uppercase tracking-[0.16em] text-brass-light transition-colors hover:border-brass-light hover:bg-mahogany"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to {category.name}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Antique Book Page-Turn Scientific Record */}
      <section className="gallery-surface py-12 sm:py-16">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <motion.div
            key={specimen.slug}
            initial={{ opacity: 0, rotateY: -4, y: 12 }}
            animate={{ opacity: 1, rotateY: 0, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            {/* Left Large Specimen Cabinet + Taxonomy */}
            <div className="space-y-6 lg:col-span-5">
              <SpecimenGallery
                images={specimen.images}
                categoryId={specimen.categoryId}
              />
              <div className="parchment-surface brass-double-frame rounded-[2px] p-1 shadow-cabinet">
                <TaxonomyTree taxonomy={specimen.taxonomy} />
              </div>
            </div>

            {/* Right Parchment Scientific Folio */}
            <div className="parchment-surface brass-double-frame relative rounded-[2px] p-6 shadow-frame sm:p-9 lg:col-span-7">
              <OrnamentalCorners size="md" colorClass="text-brass-dark/70" />

              <div className="space-y-7">
                <div>
                  <p className="font-display text-[10px] uppercase tracking-[0.24em] text-olive-dark">
                    Scientific Record · Demonstration Entry
                  </p>
                  <h2 className="mt-1 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                    General Description
                  </h2>
                  <div className="my-3 h-[1px] w-24 bg-brass-dark" />
                  <p className="font-body text-sm leading-relaxed text-ink sm:text-base">
                    {specimen.description}
                  </p>
                </div>

                <div className="rounded-[2px] border border-walnut/35 bg-ivory/70 p-5">
                  <h3 className="mb-3 flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-mahogany">
                    <Sparkles className="h-4 w-4 text-brass-dark" />
                    Morphological Characteristics
                  </h3>
                  <ul className="space-y-2">
                    {specimen.identifyingCharacteristics.map((trait) => (
                      <li
                        key={trait}
                        className="flex items-start gap-2.5 font-body text-sm text-ink"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-brass-dark" />
                        <span>{trait}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    { icon: Compass, title: 'Habitat', text: specimen.habitat },
                    { icon: Globe, title: 'Distribution', text: specimen.distribution },
                    { icon: Leaf, title: 'Feeding Habits', text: specimen.feedingHabits },
                    {
                      icon: FlaskConical,
                      title: 'Preservation Method',
                      text: specimen.preservationMethod,
                    },
                    {
                      icon: Dna,
                      title: 'Reproduction',
                      text: specimen.reproduction || 'Not recorded',
                    },
                    {
                      icon: BookOpen,
                      title: 'Biological Importance',
                      text: specimen.biologicalImportance,
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[2px] border border-walnut/35 bg-ivory/65 p-4"
                    >
                      <h3 className="mb-1.5 flex items-center gap-2 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-mahogany">
                        <item.icon className="h-3.5 w-3.5 text-brass-dark" />
                        {item.title}
                      </h3>
                      <p className="font-body text-xs leading-relaxed text-ink">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                {specimen.interestingFacts && specimen.interestingFacts.length > 0 && (
                  <div className="rounded-[2px] border border-brass-dark/40 bg-ivory/75 p-4">
                    <h3 className="mb-2 flex items-center gap-2 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-mahogany">
                      <Lightbulb className="h-4 w-4 text-brass-dark" />
                      Interesting Scientific Notes
                    </h3>
                    <ul className="space-y-1.5 font-serif text-sm italic text-ink">
                      {specimen.interestingFacts.map((fact) => (
                        <li key={fact}>“{fact}”</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Conservation & Ledger */}
                <div className="rounded-[2px] border border-walnut/40 bg-parchment-dark/65 p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-mahogany">
                      <ShieldCheck className="h-4 w-4 text-brass-dark" />
                      Conservation & Museum Ledger
                    </h3>
                    <span
                      className={`rounded-[2px] border px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-[0.12em] ${conservationBadgeColor(
                        specimen.conservationStatus
                      )}`}
                    >
                      {specimen.conservationStatus}
                    </span>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 border-t border-walnut/30 pt-3 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="font-display text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                        Date Catalogued
                      </dt>
                      <dd className="mt-0.5 font-body font-medium text-ink">
                        {specimen.dateCatalogued}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-display text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                        Locality Collected
                      </dt>
                      <dd className="mt-0.5 font-body font-medium text-ink">
                        {specimen.localityCollected}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-display text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                        Donor / Collector
                      </dt>
                      <dd className="mt-0.5 font-body font-medium text-ink">
                        {specimen.donorOrCollector}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-3 border-t border-walnut/25 pt-3 font-body text-xs italic text-ink-muted">
                    Notes: {specimen.collectionNotes}
                  </p>
                  {specimen.references && specimen.references.length > 0 && (
                    <p className="mt-2 font-body text-[11px] text-ink-muted">
                      <strong>Reference:</strong> {specimen.references.join('; ')}
                    </p>
                  )}
                </div>

                {/* Prev / Next */}
                <div className="grid grid-cols-1 gap-4 border-t border-walnut/40 pt-5 sm:grid-cols-2">
                  <Link
                    to={`/specimens/${prevSpecimen.slug}`}
                    className="group flex items-center gap-3 rounded-[2px] border border-walnut/45 bg-ivory/70 p-3.5 transition-all hover:border-brass-dark hover:bg-ivory"
                  >
                    <ArrowLeft className="h-5 w-5 shrink-0 text-mahogany transition-transform group-hover:-translate-x-1" />
                    <div className="min-w-0">
                      <p className="font-display text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                        Previous Specimen
                      </p>
                      <p className="truncate font-heading text-base font-semibold text-ink">
                        {prevSpecimen.commonName}
                      </p>
                    </div>
                  </Link>

                  <Link
                    to={`/specimens/${nextSpecimen.slug}`}
                    className="group flex items-center justify-end gap-3 rounded-[2px] border border-walnut/45 bg-ivory/70 p-3.5 text-right transition-all hover:border-brass-dark hover:bg-ivory"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                        Next Specimen
                      </p>
                      <p className="truncate font-heading text-base font-semibold text-ink">
                        {nextSpecimen.commonName}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-mahogany transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Cabinets */}
      {related.length > 0 && (
        <section className="wood-surface border-t-2 border-brass/45 py-16">
          <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-display text-2xl font-semibold tracking-[0.06em] text-ivory">
              Related Specimen Cabinets
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rel, idx) => {
                const relCat = CATEGORIES.find((c) => c.id === rel.categoryId);
                return (
                  <SpecimenCard
                    key={rel.id}
                    specimen={rel}
                    categoryName={relCat?.name}
                    index={idx}
                  />
                );
              })}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
};
