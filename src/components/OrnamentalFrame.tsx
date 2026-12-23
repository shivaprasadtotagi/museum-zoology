import React from 'react';

interface OrnamentalCornersProps {
  className?: string;
  colorClass?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const OrnamentalCorners: React.FC<OrnamentalCornersProps> = ({
  className = '',
  colorClass = 'text-brass',
  size = 'md',
}) => {
  const sizeClass =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-8 w-8' : 'h-6 w-6';

  const CornerSvg = ({ rotate }: { rotate: string }) => (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={`${sizeClass} ${colorClass} pointer-events-none select-none ${rotate}`}
      aria-hidden="true"
    >
      <path
        d="M2 2H22M2 2V22M6 6H16M6 6V16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <circle cx="6" cy="6" r="1.5" fill="currentColor" />
    </svg>
  );

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <div className="absolute left-1.5 top-1.5">
        <CornerSvg rotate="" />
      </div>
      <div className="absolute right-1.5 top-1.5">
        <CornerSvg rotate="rotate-90" />
      </div>
      <div className="absolute bottom-1.5 right-1.5">
        <CornerSvg rotate="rotate-180" />
      </div>
      <div className="absolute bottom-1.5 left-1.5">
        <CornerSvg rotate="-rotate-90" />
      </div>
    </div>
  );
};
