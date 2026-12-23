import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FlaskConical, GraduationCap, Shield } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OrnamentalCorners } from '../components/OrnamentalFrame';
import { PageTransition } from '../components/PageTransition';
import { SafeImage } from '../components/SafeImage';

export const AboutPage: React.FC = () => {
  return (
    <PageTransition>
      <section className="wood-surface border-b-2 border-brass/50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'About Museum' }]}
          />
          <p className="font-display text-xs uppercase tracking-[0.26em] text-brass-light">
            Institutional Heritage
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[0.06em] text-ivory sm:text-5xl">
            About the Zoology Museum
          </h1>
          <div className="brass-rule my-5 max-w-xs" />
          <p className="max-w-3xl font-body text-sm leading-relaxed text-parchment/85 sm:text-base">
            [Replace this summary with your college’s official Department of
            Zoology Museum overview, founding history, and academic stewardship.]
          </p>
        </div>
      </section>

      <section className="parchment-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Heritage Card */}
          <div className="relative grid grid-cols-1 gap-8 rounded-sm border-2 border-mahogany/70 bg-ivory p-6 shadow-frame sm:p-10 lg:grid-cols-12">
            <OrnamentalCorners size="md" colorClass="text-brass-dark/70" />
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-mahogany/50 bg-dark-wood">
                <SafeImage
                  src="/images/hero-museum.jpg"
                  alt="Victorian natural history museum hall architecture"
                  className="aspect-[4/3] w-full object-cover sepia-[0.2]"
                />
              </div>
              <p className="mt-2 text-center font-serif text-xs italic text-ink-muted">
                Architectural inspiration: Natural History Museum, London
              </p>
            </div>
            <div className="flex flex-col justify-center lg:col-span-7">
              <h2 className="font-heading text-3xl font-semibold text-dark-wood">
                Preserving Wonder & Scientific Rigour
              </h2>
              <div className="my-4 h-[1px] w-24 bg-brass" />
              <p className="font-body text-sm leading-relaxed text-ink">
                <strong className="font-semibold">[College Name Placeholder]</strong>{' '}
                — The Department of Zoology Museum supports teaching across
                invertebrate biology, chordate anatomy, ecology, parasitology,
                and evolutionary systematics. This digital archive translates the
                quiet dignity of nineteenth-century natural history halls into an
                accessible online study companion.
              </p>
              <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">
                The current catalogue is explicitly marked as a{' '}
                <em>demonstration collection</em> containing scientifically accurate
                reference entries. Official college accession numbers, specimen
                photographs, collector notes, and historical provenance can be
                substituted directly in the local data layer.
              </p>
            </div>
          </div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                icon: GraduationCap,
                title: 'Academic Mission',
                desc: 'To cultivate careful morphological observation, taxonomic literacy, and conservation awareness among undergraduate and postgraduate students.',
              },
              {
                icon: FlaskConical,
                title: 'Preservation Standards',
                desc: 'Specimens in zoological collections are traditionally maintained using formalin or ethanol wet mounts, pinned dry mounts, microscope slides, and osteological preparations.',
              },
              {
                icon: BookOpen,
                title: 'Digital Accessibility',
                desc: 'Students can review diagnostic characters, habitat ecology, and classification hierarchies before practical laboratory examinations.',
              },
              {
                icon: Shield,
                title: 'Ethical Stewardship',
                desc: 'Modern college museums emphasize non-destructive study, digital preservation of existing collections, and respect for wildlife conservation status.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-sm border border-walnut/45 bg-parchment p-6 shadow-parchment"
              >
                <item.icon className="mb-3 h-6 w-6 text-mahogany" aria-hidden="true" />
                <h3 className="font-heading text-xl font-semibold text-dark-wood">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/collections"
              className="brass-plate inline-flex items-center gap-2 rounded-sm px-7 py-3 font-display text-xs font-semibold uppercase tracking-[0.18em]"
            >
              Explore the Taxonomic Cabinets
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
