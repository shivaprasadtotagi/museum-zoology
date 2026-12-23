import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface ImageViewerProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  caption?: string;
  attribution?: string;
  categoryId?: string;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({
  isOpen,
  onClose,
  src,
  alt,
  caption,
  attribution,
  categoryId,
}) => {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!isOpen) {
      setZoom(1);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] flex flex-col bg-[#120b07]/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen view: ${alt}`}
          onClick={onClose}
        >
          {/* Toolbar */}
          <div
            className="mx-auto mb-4 flex w-full max-w-6xl items-center justify-between gap-4 border-b border-brass/35 pb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="truncate font-display text-xs uppercase tracking-[0.16em] text-brass-light">
              {caption || alt}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-brass/45 bg-mahogany/70 text-brass-light hover:border-brass-light"
                aria-label="Zoom out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[3.2rem] text-center font-display text-[11px] text-parchment">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-brass/45 bg-mahogany/70 text-brass-light hover:border-brass-light"
                aria-label="Zoom in"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="ml-2 flex h-9 w-9 items-center justify-center rounded-sm border border-brass/65 bg-dark-wood text-brass-light hover:bg-mahogany"
                aria-label="Close image viewer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Image Stage */}
          <div
            className="flex flex-1 items-center justify-center overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              animate={{ scale: zoom }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="origin-center rounded-sm border-2 border-brass/55 bg-dark-wood p-2 shadow-2xl"
            >
              <SafeImage
                src={src}
                categoryId={categoryId}
                alt={alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </motion.div>
          </div>

          {attribution && (
            <p
              className="mx-auto mt-3 max-w-4xl text-center font-body text-xs text-parchment/70"
              onClick={(e) => e.stopPropagation()}
            >
              Attribution: {attribution}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
