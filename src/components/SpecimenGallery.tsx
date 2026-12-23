import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { SpecimenImage } from '../types/museum';
import { SafeImage } from './SafeImage';
import { ImageViewer } from './ImageViewer';
import { OrnamentalCorners } from './OrnamentalFrame';

interface SpecimenGalleryProps {
  images: SpecimenImage[];
  categoryId: string;
}

export const SpecimenGallery: React.FC<SpecimenGalleryProps> = ({
  images,
  categoryId,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  const current = images[activeIndex] || images[0];
  if (!current) return null;

  return (
    <div>
      {/* Wooden Framed Main Plate */}
      <div className="relative overflow-hidden rounded-sm border-2 border-brass/55 bg-mahogany p-2.5 shadow-frame">
        <OrnamentalCorners size="sm" colorClass="text-brass-light/80" />

        <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-brass/35 bg-dark-wood">
          <SafeImage
            src={current.src}
            categoryId={categoryId}
            alt={current.alt}
            className="h-full w-full cursor-zoom-in object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onClick={() => setViewerOpen(true)}
          />
          <button
            type="button"
            onClick={() => setViewerOpen(true)}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm border border-brass/65 bg-dark-wood/88 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.14em] text-brass-light backdrop-blur-sm transition-colors hover:bg-mahogany"
            aria-label="Inspect specimen plate fullscreen"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Inspect Plate
          </button>
        </div>

        {(current.caption || current.attribution) && (
          <div className="mt-2.5 px-1 text-center">
            {current.caption && (
              <p className="font-serif text-sm italic text-parchment/95">
                {current.caption}
              </p>
            )}
            <p className="mt-0.5 font-body text-[11px] text-parchment/65">
              {current.attribution}
            </p>
          </div>
        )}
      </div>

      {/* Thumbnails when multiple images are provided */}
      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {images.map((img, idx) => (
            <button
              key={img.src + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`h-16 w-20 overflow-hidden rounded-sm border-2 transition-all ${
                idx === activeIndex
                  ? 'border-brass shadow-brass-glow'
                  : 'border-walnut/40 opacity-70 hover:opacity-100'
              }`}
              aria-label={`View image ${idx + 1}`}
            >
              <SafeImage
                src={img.src}
                categoryId={categoryId}
                alt={img.alt}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <ImageViewer
        isOpen={viewerOpen}
        onClose={() => setViewerOpen(false)}
        src={current.src}
        alt={current.alt}
        caption={current.caption}
        attribution={current.attribution}
        categoryId={categoryId}
      />
    </div>
  );
};
