import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BrassScrollProgress } from '../components/BrassScrollProgress';

export const MuseumLayout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="gallery-surface flex min-h-screen flex-col text-ivory">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-[2px] focus:bg-brass focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:uppercase focus:text-dark-wood"
      >
        Skip to main content
      </a>
      <BrassScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
