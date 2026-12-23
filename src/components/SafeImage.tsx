import React, { useState } from 'react';
import { getFallbackImage } from '../utils/museum';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  categoryId?: string;
  fallbackSrc?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  categoryId,
  fallbackSrc,
  className = '',
  onError,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  const primaryFallback = fallbackSrc || getFallbackImage(categoryId);

  if (fallbackFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-mahogany/80 p-4 text-center text-parchment/80 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-2 h-8 w-8 rotate-45 border border-brass/50" />
        <span className="font-display text-[10px] uppercase tracking-[0.18em] text-brass-light">
          Specimen Plate Unavailable
        </span>
      </div>
    );
  }

  return (
    <img
      src={failed ? primaryFallback : src}
      alt={alt}
      className={className}
      onError={(e) => {
        if (!failed) {
          setFailed(true);
        } else {
          setFallbackFailed(true);
        }
        onError?.(e);
      }}
      {...rest}
    />
  );
};
