import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'All Specimens', to: '/specimens' },
  { label: 'Inventory', to: '/inventory' },
  { label: 'About Museum', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/specimens?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/specimens');
    }
    setSearchQuery('');
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-wood/96 shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-sm'
          : 'wood-surface'
      } border-b border-brass/45`}
    >
      {/* Top thin antique brass trim */}
      <div className="h-[2px] w-full bg-gradient-to-r from-dark-wood via-brass to-dark-wood opacity-80" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* College Emblem + Branding */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-brass"
          aria-label="The Zoological Archive Home"
        >
          {/* College logo placeholder — replace SVG with official crest image */}
          <div className="relative flex h-11 w-11 items-center justify-center rounded-sm border border-brass/70 bg-mahogany/70 shadow-inner transition-colors group-hover:border-brass-light">
            <svg
              viewBox="0 0 40 40"
              className="h-7 w-7 text-brass-light"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 4L33 10V21C33 28.5 27 33.8 20 36C13 33.8 7 28.5 7 21V10L20 4Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="20" cy="19" r="5" stroke="currentColor" strokeWidth="1.3" />
              <path
                d="M20 10V14M20 24V28M13 19H15M25 19H27"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-brass-light sm:text-base">
              The Zoological Archive
            </p>
            <p className="font-body text-[11px] tracking-[0.06em] text-parchment/80 sm:text-xs">
              [College Name] · Dept. of Zoology
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative px-3.5 py-2 font-display text-xs uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-brass-light'
                    : 'text-parchment/85 hover:text-brass-light'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-brass"
                      className="absolute inset-x-3 bottom-0.5 h-[1.5px] bg-brass"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-brass/45 bg-mahogany/50 text-brass-light transition-all hover:border-brass hover:bg-mahogany hover:shadow-brass-glow"
            aria-label={searchOpen ? 'Close search' : 'Search specimen catalogue'}
            aria-expanded={searchOpen}
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-brass/45 bg-mahogany/50 text-brass-light transition-colors hover:border-brass lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Drawer */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-brass/30 bg-[#1a100a]"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3 sm:px-6"
            >
              <Search className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by common name, scientific name, ID, or taxonomy…"
                autoFocus
                className="w-full border-b border-brass/40 bg-transparent py-1.5 font-body text-sm text-ivory placeholder:text-parchment/45 focus:border-brass focus:outline-none"
              />
              <button
                type="submit"
                className="brass-plate shrink-0 rounded-sm px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em] transition-transform hover:scale-[1.02]"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Vintage Catalogue Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation catalogue"
            className="overflow-hidden border-t border-brass/40 bg-[#1e120b] lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-4">
              <p className="mb-3 border-b border-brass/25 pb-2 font-display text-[10px] uppercase tracking-[0.24em] text-brass/80">
                Museum Catalogue Index
              </p>
              <ul className="space-y-1">
                {NAV_LINKS.map((link, idx) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-sm px-3 py-2.5 font-display text-xs uppercase tracking-[0.16em] transition-colors ${
                          isActive
                            ? 'border border-brass/40 bg-mahogany/70 text-brass-light'
                            : 'text-parchment/85 hover:bg-mahogany/40 hover:text-brass-light'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <span className="font-serif text-xs italic text-brass/70">
                        0{idx + 1}
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
