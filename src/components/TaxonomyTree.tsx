import React from 'react';
import { motion } from 'framer-motion';
import { TaxonomicClassification } from '../types/museum';

interface TaxonomyTreeProps {
  taxonomy: TaxonomicClassification;
}

export const TaxonomyTree: React.FC<TaxonomyTreeProps> = ({ taxonomy }) => {
  const ranks = [
    { rank: 'Kingdom', value: taxonomy.kingdom },
    { rank: 'Phylum', value: taxonomy.phylum },
    ...(taxonomy.subphylum
      ? [{ rank: 'Subphylum', value: taxonomy.subphylum }]
      : []),
    { rank: 'Class', value: taxonomy.class },
    { rank: 'Order', value: taxonomy.order },
    { rank: 'Family', value: taxonomy.family },
    { rank: 'Genus', value: taxonomy.genus, italic: true },
    { rank: 'Species', value: taxonomy.species, italic: true },
  ];

  return (
    <div className="rounded-sm border border-walnut/40 bg-ivory/65 p-5 shadow-inner">
      <h3 className="mb-4 border-b border-walnut/30 pb-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-mahogany">
        Taxonomic Hierarchy
      </h3>
      <ol className="relative space-y-2.5 pl-4">
        {/* Vertical brass stem */}
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-2 left-1 top-2 w-[1.5px] origin-top bg-brass/70"
          aria-hidden="true"
        />

        {ranks.map((item, idx) => (
          <motion.li
            key={item.rank}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ paddingLeft: `${Math.min(idx * 8, 40)}px` }}
            className="relative flex items-baseline gap-2.5"
          >
            <span
              className="absolute -left-[15px] top-2 h-2 w-2 rotate-45 border border-brass-dark bg-parchment"
              aria-hidden="true"
            />
            <span className="w-24 shrink-0 font-display text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {item.rank}
            </span>
            <span
              className={`font-body text-sm font-medium text-dark-wood ${
                item.italic ? 'italic' : ''
              }`}
            >
              {item.value}
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
};
