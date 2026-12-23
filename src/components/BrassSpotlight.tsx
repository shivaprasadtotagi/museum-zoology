import React from 'react';

interface BrassSpotlightProps {
  className?: string;
}

export const BrassSpotlight: React.FC<BrassSpotlightProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-center ${className}`}
      aria-hidden="true"
    >
      {/* Overhead brass lamp fixture */}
      <div className="relative h-2.5 w-14 rounded-b-md border border-t-0 border-[#ecd39c]/70 bg-gradient-to-b from-[#7a5b2b] via-[#b18b4f] to-[#d4a65c] shadow-[0_3px_10px_rgba(0,0,0,0.65)]">
        <div className="absolute inset-x-2 bottom-0.5 h-1 rounded-full bg-[#fff3cc]/90 blur-[1px]" />
      </div>
      {/* Warm volumetric amber spotlight cone */}
      <div className="spotlight-cone -mt-0.5 h-32 w-full opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
};
