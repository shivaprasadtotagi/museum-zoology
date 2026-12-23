import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  Layers,
  Microscope,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SPECIMENS } from '../data/specimens';
import {
  computeMuseumStats,
  getSpecimenCountForCategory,
} from '../utils/museum';
import { useCountUp } from '../hooks/useCountUp';
import { MuseumHero } from '../components/MuseumHero';
import { CategoryCard } from '../components/CategoryCard';
import { SpecimenCard } from '../components/SpecimenCard';
import { OrnamentalCorners } from '../components/OrnamentalFrame';
import { PageTransition } from '../components/PageTransition';
import { SafeImage } from '../components/SafeImage';

gsap.registerPlugin(ScrollTrigger);

const StatCounter: React.FC<{
  label: string;
  value: number;
  note: string;
  inView: boolean;
}> = ({ label, value, note, inView }) => {
  const animated = useCountUp(value, inView, 1300);

  return (
    <div className="mahogany-frame brass-double-frame relative rounded-[2px] px-6 py-7 text-center shadow-cabinet">
      <OrnamentalCorners size="sm" colorClass="text-brass-light/65" />
      <p className="font-display text-4xl font-semibold tracking-wide text-brass-light sm:text-5xl">
        {animated}
      </p>
      <p className="mt-2 font-display text-xs uppercase tracking-[0.2em] text-ivory">
        {label}
      </p>
      <p className="mt-1 font-serif text-xs italic text-parchment/75">{note}</p>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const stats = computeMuseumStats(SPECIMENS, CATEGORIES);
  const featured = SPECIMENS.filter((s) => s.featured).slice(0, 8);
  const statsRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.25 });

  // GSAP ScrollTrigger for decorative brass rules & room reveals
  useEffect(() => {
    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-draw-rule').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'center center',
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* Room 1: Grand Museum Entrance */}
        <MuseumHero />

        {/* Room 2: Welcome to Our Zoology Museum */}
        <section className="parchment-surface border-b-2 border-brass/50 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="mahogany-frame brass-double-frame relative rounded-[2px] p-3 shadow-frame">
                  <OrnamentalCorners size="md" colorClass="text-brass-light/80" />
                  <div className="overflow-hidden rounded-[2px] border border-brass/40 bg-dark-wood">
                    <SafeImage
                      src="/images/museum-intro.jpg"
                      alt="Historic natural history museum hall interior"
                      className="aspect-[4/3] w-full object-cover sepia-[0.2]"
                    />
                  </div>
                  <p className="mt-2.5 text-center font-serif text-xs italic text-parchment/85">
                    Architectural reference: Natural History Museum, London
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="font-display text-xs uppercase tracking-[0.26em] text-olive-dark">
                  Exhibition Room I
                </p>
                <h2 className="mt-2 font-heading text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                  Welcome to Our Zoology Museum
                </h2>
                <div className="my-5 h-[1px] w-28 bg-brass-dark" />

                <p className="font-body text-base leading-relaxed text-ink">
                  <span className="font-semibold">[College Name Placeholder]</span>{' '}
                  invites students, professors, researchers, and visitors into{' '}
                  <strong>The Naturalist’s Archive</strong> — a digital gallery
                  inspired by nineteenth-century London natural history museums.
                </p>
                <p className="mt-4 font-body text-sm leading-relaxed text-ink-muted">
                  Every exhibit is presented inside an individually framed
                  mahogany cabinet complete with overhead brass lighting,
                  preservation-appropriate mounts (glass wet jars, pinned
                  entomology cases, wooden pedestals, skeletal stands, and
                  enlarged microscope slides), and archival parchment labels.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    { icon: Microscope, title: 'Practical Spotting', desc: 'Supports undergraduate and postgraduate laboratory identification.' },
                    { icon: Layers, title: 'Broad Diversity', desc: 'Spanning Protozoa through Hemichordata and vertebrate Chordata.' },
                    { icon: FlaskConical, title: 'Preservation Fidelity', desc: 'Distinct wet-jar, pedestal, entomology, skeletal, and slide displays.' },
                    { icon: Compass, title: 'Scholarly Taxonomy', desc: 'Accurate Linnaean hierarchy clearly separating teaching groupings.' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-[2px] border border-walnut/35 bg-ivory/75 p-3.5"
                    >
                      <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-mahogany" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-body text-xs leading-relaxed text-ink-muted">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Room 3: Featured Specimens — 4-column mahogany cabinet gallery */}
        <section className="gallery-surface border-b-2 border-brass/50 py-20 sm:py-24">
          <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="font-display text-xs uppercase tracking-[0.26em] text-brass-light">
                Exhibition Room II · Curated Selection
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[0.06em] text-ivory sm:text-4xl">
                Featured Specimens
              </h2>
              <div className="gsap-draw-rule brass-rule mx-auto my-5 max-w-sm" />
              <p className="font-body text-sm leading-relaxed text-parchment/85 sm:text-base">
                Individually illuminated museum exhibits showcasing wet-preserved
                glass jars, pinned entomological frames, pedestals, and enlarged
                microscopic slides.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {featured.map((specimen, idx) => {
                const cat = CATEGORIES.find((c) => c.id === specimen.categoryId);
                return (
                  <SpecimenCard
                    key={specimen.id}
                    specimen={specimen}
                    categoryName={cat?.name}
                    index={idx}
                  />
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <Link
                to="/specimens"
                className="brass-plate inline-flex items-center gap-2.5 rounded-[2px] px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] transition-all hover:shadow-brass-glow"
              >
                Examine All {SPECIMENS.length} Specimens
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Room 4: Cabinets of Curiosity (All 13 Categories) */}
        <section className="wood-surface border-b-2 border-brass/50 py-20 sm:py-24">
          <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="font-display text-xs uppercase tracking-[0.26em] text-brass-light">
                Exhibition Room III · Explore the Animal Kingdom
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[0.06em] text-ivory sm:text-4xl">
                Cabinets of Curiosity
              </h2>
              <div className="gsap-draw-rule brass-rule mx-auto my-5 max-w-sm" />
              <p className="font-body text-sm leading-relaxed text-parchment/85">
                Browse twelve formal Animalia phyla alongside the traditional
                educational collection of Protozoa.
              </p>
            </div>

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

        {/* Room 5: Museum Collection Statistics */}
        <section
          ref={statsRef}
          className="gallery-surface border-b-2 border-brass/50 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="font-display text-xs uppercase tracking-[0.24em] text-brass-light">
                Archive Ledger
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[0.08em] text-ivory sm:text-3xl">
                Museum Collection Statistics
              </h2>
              <p className="mt-2 font-serif text-sm italic text-parchment/75">
                Computed directly from the demonstration archive dataset
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <StatCounter
                label="Total Specimens"
                value={stats.totalSpecimens}
                note="Unique catalogued records"
                inView={statsInView}
              />
              <StatCounter
                label="Collections"
                value={stats.totalCategories}
                note="Phyla & teaching groups"
                inView={statsInView}
              />
              <StatCounter
                label="Featured Exhibits"
                value={stats.featuredSpecimens}
                note="Highlighted cabinets"
                inView={statsInView}
              />
              <StatCounter
                label="Collection Groups"
                value={stats.collectionGroups}
                note="Cabinets & nested ranks"
                inView={statsInView}
              />
            </div>
          </div>
        </section>

        {/* Room 6: Educational Importance (Open Vintage Folio) */}
        <section className="parchment-surface py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2px] border-2 border-mahogany bg-ivory shadow-frame">
              <OrnamentalCorners size="md" colorClass="text-brass-dark/75" />
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="border-b border-walnut/30 p-8 sm:p-12 md:border-b-0 md:border-r md:shadow-[inset_-12px_0_24px_rgba(67,38,25,0.08)]">
                  <div className="mb-4 inline-flex items-center gap-2 text-mahogany">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                    <span className="font-display text-xs uppercase tracking-[0.22em]">
                      Folio I · Educational Importance
                    </span>
                  </div>
                  <h2 className="font-heading text-3xl font-semibold text-ink">
                    A Living Classroom of Comparative Zoology
                  </h2>
                  <div className="my-5 h-[1px] w-24 bg-brass-dark" />
                  <p className="font-body text-sm leading-relaxed text-ink">
                    From understanding why <em>Amphioxus</em> bridges chordate
                    evolution to contrasting the calcareous lattice of{' '}
                    <em>Euplectella</em> against freshwater <em>Hydra</em>,
                    students gain clear visual access to every major body plan.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      to="/about"
                      className="brass-plate rounded-[2px] px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.16em]"
                    >
                      About Our Department
                    </Link>
                    <Link
                      to="/contact"
                      className="rounded-[2px] border border-mahogany/60 px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:bg-parchment"
                    >
                      Visit Our Museum
                    </Link>
                  </div>
                </div>

                <div className="bg-parchment/50 p-8 sm:p-12 md:shadow-[inset_12px_0_24px_rgba(67,38,25,0.08)]">
                  <p className="mb-5 font-display text-xs uppercase tracking-[0.22em] text-mahogany">
                    Folio II · Study Pathways
                  </p>
                  <ul className="space-y-4">
                    {[
                      { num: 'I.', title: 'Taxonomy & Systematics', text: 'Interactive classification trees distinguish formal phyla from traditional groupings.' },
                      { num: 'II.', title: 'Practical Examinations', text: 'Quick spotting review across wet jars, slides, entomology boxes, and dry mounts.' },
                      { num: 'III.', title: 'Comparative Anatomy', text: 'Contrast symmetry, coelomic organization, skeletons, and appendages.' },
                      { num: 'IV.', title: 'Conservation Awareness', text: 'Verified conservation status notes highlight vulnerable and endangered taxa.' },
                    ].map((item) => (
                      <li key={item.num} className="flex gap-3">
                        <span className="font-display text-sm font-semibold text-brass-dark">
                          {item.num}
                        </span>
                        <div>
                          <h3 className="font-heading text-base font-semibold text-ink">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 font-body text-xs leading-relaxed text-ink-muted">
                            {item.text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
