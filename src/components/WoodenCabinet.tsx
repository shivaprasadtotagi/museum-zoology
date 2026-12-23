import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Category } from '../types/museum';
import { SafeImage } from './SafeImage';
import { OrnamentalCorners } from './OrnamentalFrame';
import { BrassSpotlight } from './BrassSpotlight';

interface WoodenCabinetProps {
  category: Category;
  specimenCount: number;
  index?: number;
}

export const WoodenCabinet: React.FC<WoodenCabinetProps> = ({
  category,
  specimenCount,
  index = 0,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.05, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group mahogany-frame brass-double-frame relative flex h-full flex-col overflow-hidden rounded-[2px] p-2.5 shadow-cabinet transition-all duration-500 hover:-translate-y-1 hover:shadow-cabinet-hover"
    >
      <OrnamentalCorners size="sm" colorClass="text-brass-light/70" />

      {/* Top Cabinet Moulding */}
      <div className="mb-2 flex items-center justify-between border-b border-brass/25 px-1 pb-1.5">
        <span className="font-display text-[9px] uppercase tracking-[0.2em] text-brass-light/90">
          {category.cabinetNumber}
        </span>
        <span
          className={`rounded-[2px] border px-1.5 py-0.5 font-display text-[8px] uppercase tracking-[0.12em] ${
            category.rankNote === 'Traditional Teaching Grouping'
              ? 'border-brass/45 bg-dark-wood/80 text-brass-light'
              : 'border-olive/70 bg-olive-dark/70 text-parchment'
          }`}
        >
          {category.rankNote === 'Traditional Teaching Grouping'
            ? 'Teaching Group'
            : 'Formal Phylum'}
        </span>
      </div>

      {/* Illuminated Glass Display Chamber */}
      <Link
        to={`/collections/${category.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-brass/35 bg-[#160e08] shadow-[inset_0_4px_18px_rgba(0,0,0,0.85)]"
        aria-label={`Explore ${category.name} cabinet`}
      >
        <BrassSpotlight />
        <SafeImage
          src={category.image}
          categoryId={category.id}
          alt={`${category.name} scientific illustration plate`}
          className="h-full w-full object-cover sepia-[0.18] transition-all duration-700 ease-out group-hover:scale-105 group-hover:sepia-0"
          loading="lazy"
        />
        <div
          className="cabinet-glass-sheen pointer-events-none absolute -inset-y-4 -left-full w-[70%] -skew-x-12 opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100"
          aria-hidden="true"
        />
      </Link>

      {/* Cream Parchment Nameplate */}
      <div className="parchment-surface flex flex-1 flex-col justify-between border-t border-brass/55 px-3.5 pb-3 pt-3 text-center">
        <div>
          <p className="font-display text-[9px] font-semibold uppercase tracking-[0.18em] text-olive-dark">
            {specimenCount} {specimenCount === 1 ? 'Specimen' : 'Specimens'}
          </p>
          <h3 className="mt-0.5 font-heading text-xl font-semibold text-ink">
            {category.name}
          </h3>
          <p className="font-serif text-sm italic text-mahogany">
            {category.scientificName}
          </p>
          <p className="mt-2 line-clamp-2 font-body text-[11px] leading-relaxed text-ink-muted">
            {category.shortDescription}
          </p>
        </div>

        <div className="mt-3 border-t border-walnut/35 pt-2.5">
          <Link
            to={`/collections/${category.slug}`}
            className="inline-flex items-center justify-center gap-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition-all group-hover:translate-x-0.5 group-hover:text-mahogany"
          >
            Open Cabinet
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
