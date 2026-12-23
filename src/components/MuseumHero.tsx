import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import gsap from 'gsap';
import { OrnamentalCorners } from './OrnamentalFrame';
import { DustParticles } from './DustParticles';

const DOOR_STORAGE_KEY = 'naturalists_archive_doors_seen_v2';

export const MuseumHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.13]);

  const [showDoors, setShowDoors] = useState(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && !sessionStorage.getItem(DOOR_STORAGE_KEY)) {
      setShowDoors(true);
      sessionStorage.setItem(DOOR_STORAGE_KEY, '1');
      const timer = window.setTimeout(() => setShowDoors(false), 2650);
      return () => window.clearTimeout(timer);
    }
  }, []);

  // GSAP subtle entrance reveal for typography inside hero plaque
  useEffect(() => {
    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !titleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal-item', {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        delay: showDoors ? 1.1 : 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, titleRef);

    return () => ctx.revert();
  }, [showDoors]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[88vh] w-full items-center justify-center overflow-hidden border-b-2 border-brass/55 bg-dark-wood"
      aria-label="Museum Entrance"
    >
      {/* Parallax Museum Hall Photograph */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-museum.jpg"
          alt="Grand nineteenth-century natural history museum hall with vaulted arches"
          className="h-full w-full object-cover object-center brightness-[0.52] sepia-[0.34] contrast-[1.1]"
        />
      </motion.div>

      {/* Warm Victorian Amber Lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 34%, rgba(212, 166, 92, 0.25) 0%, rgba(33, 23, 15, 0.65) 55%, rgba(20, 12, 7, 0.94) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark-wood/65 via-transparent to-gallery-bg"
        aria-hidden="true"
      />

      <DustParticles count={24} className="hidden sm:block" />

      {/* Ornate Framed Entrance Plaque */}
      <div ref={titleRef} className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <div className="mahogany-frame brass-double-frame relative rounded-[2px] bg-[#1d120b]/82 px-6 py-12 shadow-[0_24px_70px_rgba(0,0,0,0.78)] backdrop-blur-[2px] sm:px-14 sm:py-16">
          <OrnamentalCorners size="lg" colorClass="text-brass-light/85" />

          <p className="hero-reveal-item mb-3 font-display text-xs font-medium uppercase tracking-[0.28em] text-brass-light sm:text-sm">
            Department of Zoology
          </p>

          <p className="hero-reveal-item font-display text-sm uppercase tracking-[0.32em] text-parchment/90 sm:text-base">
            The Naturalist’s Archive
          </p>

          <div className="hero-reveal-item brass-rule mx-auto my-6 max-w-xs opacity-90" />

          <h1
            className="hero-reveal-item font-display text-3xl font-semibold leading-tight tracking-[0.06em] text-ivory sm:text-5xl lg:text-[3.4rem]"
            style={{ textShadow: '0 4px 26px rgba(0, 0, 0, 0.78)' }}
          >
            A Journey Through the Animal Kingdom
          </h1>

          <p className="hero-reveal-item mx-auto mt-5 max-w-xl font-serif text-xl italic text-brass-light sm:text-2xl">
            Explore, Observe, Discover and Preserve.
          </p>

          <p className="hero-reveal-item mx-auto mt-4 max-w-2xl font-body text-sm leading-relaxed text-parchment/85 sm:text-base">
            Enter our historic Victorian-inspired digital museum of mahogany specimen
            cabinets, preserved anatomical exhibits, and scholarly zoological records.
          </p>

          <div className="hero-reveal-item mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/specimens"
              className="brass-plate group inline-flex w-full items-center justify-center gap-2.5 rounded-[2px] px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] transition-all hover:brightness-105 hover:shadow-brass-glow sm:w-auto"
            >
              Explore the Museum
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/collections"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-[2px] border border-brass/65 bg-dark-wood/75 px-7 py-3.5 font-display text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-all hover:border-brass-light hover:bg-mahogany sm:w-auto"
            >
              <BookOpen className="h-4 w-4 text-brass-light" />
              Browse Cabinets
            </Link>
          </div>
        </div>
      </div>

      {/* Brief Skippable Victorian Wooden Doors Sequence (< 3s, First Visit Only) */}
      <AnimatePresence>
        {showDoors && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setShowDoors(false)}
            className="fixed inset-0 z-[100] flex cursor-pointer overflow-hidden bg-black/30"
            role="dialog"
            aria-label="Opening museum doors. Click anywhere to skip."
          >
            {/* Central Golden Light Seam */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.2 }}
              animate={{ opacity: [0, 0.95, 0], scaleX: [0.2, 1.4, 3] }}
              transition={{ duration: 1.5, times: [0, 0.45, 1] }}
              className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#f6d992] to-transparent blur-md"
            />

            {/* Left Mahogany Door */}
            <motion.div
              initial={{ x: '0%' }}
              animate={{ x: '-100%' }}
              transition={{ duration: 1.6, delay: 0.55, ease: [0.65, 0, 0.35, 1] }}
              className="mahogany-frame relative flex h-full w-1/2 items-center justify-end border-r-2 border-brass/85 shadow-2xl"
            >
              <div className="absolute inset-8 hidden rounded-[2px] border border-brass/25 sm:block" />
              <div className="mr-6 h-20 w-2.5 rounded-full border border-brass-light/70 bg-gradient-to-b from-[#ecd39c] via-[#b18b4f] to-[#7a5b2b] shadow-lg" />
            </motion.div>

            {/* Right Mahogany Door */}
            <motion.div
              initial={{ x: '0%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.6, delay: 0.55, ease: [0.65, 0, 0.35, 1] }}
              className="mahogany-frame relative flex h-full w-1/2 items-center justify-start border-l-2 border-brass/85 shadow-2xl"
            >
              <div className="absolute inset-8 hidden rounded-[2px] border border-brass/25 sm:block" />
              <div className="ml-6 h-20 w-2.5 rounded-full border border-brass-light/70 bg-gradient-to-b from-[#ecd39c] via-[#b18b4f] to-[#7a5b2b] shadow-lg" />
            </motion.div>

            {/* Center Branding Emblem fading as doors part */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center text-center"
            >
              <div className="brass-plate rounded-[2px] px-7 py-4 shadow-2xl">
                <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-dark-wood sm:text-base">
                  The Naturalist’s Archive
                </p>
                <p className="mt-0.5 font-serif text-xs italic text-mahogany">
                  [College Name] · Department of Zoology
                </p>
              </div>
              <span className="mt-6 rounded-[2px] border border-brass/40 bg-dark-wood/90 px-4 py-1.5 font-display text-[10px] uppercase tracking-[0.2em] text-brass-light">
                Click to Skip Entrance
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
