import React from 'react';
import { motion } from 'framer-motion';

interface MuseumLoaderProps {
  label?: string;
}

export const MuseumLoader: React.FC<MuseumLoaderProps> = ({
  label = 'Consulting the Archives…',
}) => {
  return (
    <div
      className="flex min-h-[45vh] flex-col items-center justify-center gap-5 px-6 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="relative h-14 w-14">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          className="h-full w-full rounded-full border border-brass/30 border-t-brass"
        />
        <div className="absolute inset-2 flex items-center justify-center rounded-full border border-brass/40 bg-dark-wood/70">
          <div className="h-2 w-2 rotate-45 bg-brass" />
        </div>
      </div>
      <p className="font-display text-xs uppercase tracking-[0.22em] text-brass-light/90">
        {label}
      </p>
    </div>
  );
};
