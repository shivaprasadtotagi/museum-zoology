import React from 'react';
import { motion } from 'framer-motion';

interface CategoryNameplateProps {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  note?: string;
}

export const CategoryNameplate: React.FC<CategoryNameplateProps> = ({
  label,
  count,
  active,
  onClick,
  note,
}) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={`group relative inline-flex items-center gap-2 rounded-[2px] border px-3.5 py-2 font-display text-[10px] uppercase tracking-[0.15em] transition-all duration-300 ${
        active
          ? 'brass-plate font-bold text-dark-wood shadow-brass-glow'
          : 'border-brass/40 bg-[#2b1a10]/90 text-parchment/85 hover:border-brass-light hover:bg-mahogany/90 hover:text-brass-light'
      }`}
      aria-pressed={active}
      title={note}
    >
      <span>{label}</span>
      <span
        className={`rounded-sm px-1.5 py-0.5 font-serif text-[11px] font-semibold leading-none ${
          active
            ? 'bg-dark-wood/15 text-dark-wood'
            : 'bg-dark-wood/75 text-brass-light'
        }`}
      >
        {count}
      </span>
    </motion.button>
  );
};
