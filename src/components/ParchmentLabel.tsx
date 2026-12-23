import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ParchmentLabelProps {
  categoryLabel: string;
  commonName: string;
  scientificName: string;
  specimenId: string;
  actionLabel?: string;
}

export const ParchmentLabel: React.FC<ParchmentLabelProps> = ({
  categoryLabel,
  commonName,
  scientificName,
  specimenId,
  actionLabel = 'Examine Specimen',
}) => {
  return (
    <div className="parchment-surface relative flex flex-1 flex-col justify-between border-t border-brass/55 px-4 pb-3.5 pt-3 text-center shadow-[inset_0_2px_10px_rgba(67,38,25,0.22)]">
      <div>
        <div className="mb-1 flex items-center justify-center gap-2">
          <span className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-olive-dark">
            {categoryLabel}
          </span>
          <span className="text-brass-dark/60" aria-hidden="true">
            ·
          </span>
          <span className="font-display text-[9px] tracking-[0.12em] text-ink-muted">
            {specimenId}
          </span>
        </div>

        <h3 className="font-heading text-lg font-semibold leading-snug text-ink sm:text-[1.15rem]">
          {commonName}
        </h3>
        <p className="mt-0.5 font-serif text-[15px] italic leading-tight text-mahogany">
          {scientificName}
        </p>
      </div>

      {/* Antique thin divider + Examine action */}
      <div className="mt-3 pt-2.5 border-t border-walnut/35">
        <span className="inline-flex items-center justify-center gap-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-ink transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-mahogany">
          <span>{actionLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </div>
  );
};
