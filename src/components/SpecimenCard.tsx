import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Specimen } from '../types/museum';
import { inferExhibitStyle } from '../utils/museum';
import { SafeImage } from './SafeImage';
import { OrnamentalCorners } from './OrnamentalFrame';
import { BrassSpotlight } from './BrassSpotlight';
import { GlassJarOverlay } from './GlassJarOverlay';
import { ParchmentLabel } from './ParchmentLabel';

interface SpecimenCardProps {
  specimen: Specimen;
  categoryName?: string;
  view?: 'grid' | 'list';
  index?: number;
}

export const SpecimenCard: React.FC<SpecimenCardProps> = ({
  specimen,
  categoryName,
  view = 'grid',
  index = 0,
}) => {
  const image = specimen.images[0];
  const styleType = inferExhibitStyle(specimen);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 20, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    // Gentle ≤ 3° museum cabinet perspective tilt
    setTilt({
      rx: (0.5 - py) * 5.2,
      ry: (px - 0.5) * 5.2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 20, active: false });
  };

  if (view === 'list') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.25) }}
        className="group mahogany-frame brass-double-frame flex flex-col gap-4 rounded-[2px] p-3.5 shadow-cabinet transition-all duration-300 hover:shadow-cabinet-hover sm:flex-row sm:items-center"
      >
        <Link
          to={`/specimens/${specimen.slug}`}
          className="relative h-28 w-full shrink-0 overflow-hidden rounded-[2px] border border-brass/45 bg-dark-wood sm:h-24 sm:w-32"
        >
          <SafeImage
            src={image?.src}
            categoryId={specimen.categoryId}
            alt={image?.alt || specimen.commonName}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        <div className="parchment-surface min-w-0 flex-1 rounded-[2px] border border-brass/40 p-3.5">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="rounded-[2px] bg-dark-wood px-2 py-0.5 font-display text-[9px] tracking-[0.14em] text-brass-light">
              {specimen.id}
            </span>
            <span className="font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-olive-dark">
              {categoryName || specimen.taxonomy.phylum}
            </span>
            {specimen.magnification && (
              <span className="rounded-[2px] border border-walnut/40 bg-ivory px-1.5 py-0.5 font-serif text-[10px] italic text-mahogany">
                {specimen.magnification}
              </span>
            )}
          </div>
          <h3 className="font-heading text-xl font-semibold text-ink">
            <Link to={`/specimens/${specimen.slug}`} className="hover:text-mahogany">
              {specimen.commonName}
            </Link>
          </h3>
          <p className="font-serif text-base italic text-mahogany">
            {specimen.scientificName}
          </p>
        </div>

        <Link
          to={`/specimens/${specimen.slug}`}
          className="brass-plate inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.16em]"
        >
          Examine Specimen
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </motion.article>
    );
  }

  // Render the authentic museum preservation container
  const renderExhibitDisplay = () => {
    const imgEl = (
      <SafeImage
        src={image?.src}
        categoryId={specimen.categoryId}
        alt={image?.alt || specimen.commonName}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        loading="lazy"
      />
    );

    if (styleType === 'wet-jar') {
      return <GlassJarOverlay>{imgEl}</GlassJarOverlay>;
    }

    if (styleType === 'entomology-case') {
      return (
        <div className="flex h-full w-full items-center justify-center p-4 pt-6">
          <div className="relative h-full w-full overflow-hidden rounded-[2px] border-[3px] border-[#65432B] bg-[#dfd0b1] p-1.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.45),0_8px_18px_rgba(0,0,0,0.7)]">
            <div className="relative h-full w-full overflow-hidden border border-brass-dark/50">
              {imgEl}
            </div>
            {/* Pin marker */}
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-brass-dark/90 shadow"
              aria-hidden="true"
            />
          </div>
        </div>
      );
    }

    if (styleType === 'microscope-slide') {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 pt-6">
          <div className="relative flex h-[76%] w-full items-center justify-center rounded-[3px] border border-amber-100/45 bg-gradient-to-br from-[#2a1f18] via-[#1f1812] to-[#150f0b] p-2 shadow-[0_8px_20px_rgba(0,0,0,0.75)]">
            {/* Brass slide clips */}
            <span
              className="pointer-events-none absolute -left-1 top-1/2 h-7 w-2.5 -translate-y-1/2 rounded-r-sm border border-[#ecd39c]/60 bg-brass-plate bg-gradient-to-b from-[#d4a65c] to-[#856532]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -right-1 top-1/2 h-7 w-2.5 -translate-y-1/2 rounded-l-sm border border-[#ecd39c]/60 bg-gradient-to-b from-[#d4a65c] to-[#856532]"
              aria-hidden="true"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-brass/75 shadow-inner">
              {imgEl}
            </div>
          </div>
          <span className="mt-2 rounded-[2px] border border-brass/45 bg-dark-wood/90 px-2.5 py-0.5 font-display text-[8px] uppercase tracking-[0.14em] text-brass-light">
            {specimen.magnification || 'Enlarged Microscopic Slide'}
          </span>
        </div>
      );
    }

    if (styleType === 'skeleton-stand') {
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-end p-4 pt-6">
          <div className="relative flex h-[84%] w-full items-center justify-center overflow-hidden rounded-[2px] border border-brass/30 bg-[#140d08]">
            {imgEl}
          </div>
          {/* Dark brass mounting rod + wooden base */}
          <div className="h-2.5 w-1 bg-brass-dark" aria-hidden="true" />
          <div
            className="h-3 w-3/4 rounded-t-[2px] border border-brass/40 bg-gradient-to-b from-[#5c3924] to-[#24140b] shadow-md"
            aria-hidden="true"
          />
        </div>
      );
    }

    // Default: Dry Specimen on Wooden Pedestal
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-end p-4 pt-6">
        <div className="relative h-[86%] w-full overflow-hidden rounded-[2px] border border-brass/35 bg-[#1b110b] shadow-[0_8px_18px_rgba(0,0,0,0.75)]">
          {imgEl}
          <div
            className="cabinet-glass-sheen pointer-events-none absolute -inset-y-4 -left-full w-[65%] -skew-x-12 opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
        <div
          className="h-3 w-[88%] rounded-b-[2px] border-x border-b border-brass/45 bg-gradient-to-b from-[#65432B] to-[#2e1910] shadow-[0_5px_12px_rgba(0,0,0,0.85)]"
          aria-hidden="true"
        />
      </div>
    );
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.04, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: tilt.active
          ? 'transform 0.12s ease-out'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="h-full will-change-transform"
    >
      <Link
        to={`/specimens/${specimen.slug}`}
        className="group mahogany-frame brass-double-frame relative flex h-full flex-col overflow-hidden rounded-[2px] p-2.5 shadow-cabinet transition-shadow duration-500 hover:shadow-cabinet-hover focus-visible:ring-2 focus-visible:ring-brass-light"
        aria-label={`Examine ${specimen.commonName} (${specimen.scientificName})`}
      >
        <OrnamentalCorners size="sm" colorClass="text-brass-light/70" />

        {/* Dynamic pointer reflection */}
        {tilt.active && (
          <div
            className="pointer-events-none absolute inset-0 z-30 opacity-35 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 232, 180, 0.25), transparent 55%)`,
            }}
            aria-hidden="true"
          />
        )}

        {/* Recessed Square Specimen Display Chamber */}
        <div className="relative aspect-square w-full overflow-hidden rounded-[2px] border border-brass/35 bg-gradient-to-b from-[#1a0f09] via-[#24160e] to-[#120a06] shadow-[inset_0_4px_22px_rgba(0,0,0,0.88)]">
          <BrassSpotlight />
          {renderExhibitDisplay()}
        </div>

        {/* Cream Parchment Information Plate */}
        <ParchmentLabel
          categoryLabel={categoryName || specimen.taxonomy.phylum}
          commonName={specimen.commonName}
          scientificName={specimen.scientificName}
          specimenId={specimen.id}
        />
      </Link>
    </motion.div>
  );
};
