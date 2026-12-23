import React from 'react';

interface GlassJarOverlayProps {
  children: React.ReactNode;
}

/**
 * Wraps a wet-preserved specimen photograph inside an antique cylindrical
 * museum glass jar with brass/cork lid, amber preservation liquid, curved rim,
 * and specular glass highlights.
 */
export const GlassJarOverlay: React.FC<GlassJarOverlayProps> = ({ children }) => {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-4 pt-6">
      {/* Dark wooden shelf base */}
      <div
        className="pointer-events-none absolute inset-x-2 bottom-1.5 h-3 rounded-sm bg-gradient-to-b from-[#523020] to-[#1a100a] shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
        aria-hidden="true"
      />

      {/* Cylindrical Glass Jar */}
      <div className="relative flex h-full w-[82%] flex-col items-center">
        {/* Antique cork / brass stopper lid */}
        <div
          className="relative z-20 -mb-1 h-3 w-[54%] rounded-t-[3px] border border-[#d4a65c]/60 bg-gradient-to-r from-[#3a2315] via-[#7c5634] to-[#2e1b10] shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
          aria-hidden="true"
        >
          <div className="h-[2px] w-full bg-[#ecd39c]/40" />
        </div>

        {/* Jar Glass Rim */}
        <div
          className="relative z-20 h-1.5 w-[64%] rounded-full border border-[#f5e7c2]/40 bg-gradient-to-r from-white/10 via-amber-100/35 to-white/10"
          aria-hidden="true"
        />

        {/* Jar Body */}
        <div className="relative z-10 flex w-full flex-1 overflow-hidden rounded-b-[18px] rounded-t-[10px] border border-amber-100/30 bg-[#1a110b]/70 shadow-[inset_0_0_24px_rgba(0,0,0,0.65),0_10px_20px_rgba(0,0,0,0.72)]">
          {/* Specimen Content */}
          <div className="relative h-full w-full overflow-hidden">
            {children}
          </div>

          {/* Warm amber preservation liquid tint */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-amber-200/10 via-amber-500/8 to-amber-900/35 mix-blend-multiply"
            aria-hidden="true"
          />

          {/* Liquid meniscus line */}
          <div
            className="pointer-events-none absolute inset-x-0 top-2.5 h-[2px] bg-gradient-to-r from-transparent via-amber-100/55 to-transparent"
            aria-hidden="true"
          />

          {/* Cylindrical vertical specular reflections */}
          <div
            className="pointer-events-none absolute inset-y-2 left-2 w-2 rounded-full bg-gradient-to-b from-white/30 via-white/10 to-white/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-3 right-2.5 w-1 rounded-full bg-gradient-to-b from-amber-100/22 via-transparent to-amber-100/15"
            aria-hidden="true"
          />

          {/* Moving glass sheen on hover */}
          <div
            className="cabinet-glass-sheen pointer-events-none absolute -inset-y-4 -left-full w-[70%] -skew-x-12 opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
};
