import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="wood-surface border-t-2 border-brass/50 text-parchment/85">
      <div className="brass-rule opacity-70" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-brass/70 bg-mahogany/70">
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
                </svg>
              </div>
              <div>
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-brass-light">
                  The Zoological Archive
                </h2>
                <p className="font-body text-xs text-parchment/75">
                  [College Name Placeholder]
                </p>
              </div>
            </div>
            <p className="font-body text-sm leading-relaxed text-parchment/75">
              Department of Zoology Digital Museum. Preserving biodiversity and
              supporting practical scientific education through curated
              zoological collections.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Museum Halls
            </h3>
            <ul className="space-y-2.5 font-body text-sm">
              {[
                { label: 'Museum Entrance', to: '/' },
                { label: 'Taxonomic Collections', to: '/collections' },
                { label: 'All Specimens Catalogue', to: '/specimens' },
                { label: 'Departmental Inventory', to: '/inventory' },
                { label: 'About the Museum', to: '/about' },
                { label: 'Curatorial Contact', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-2 text-parchment/80 transition-colors hover:text-brass-light"
                  >
                    <span className="h-1 w-1 rotate-45 bg-brass/70" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Groups */}
          <div>
            <h3 className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Key Cabinets
            </h3>
            <ul className="space-y-2.5 font-body text-sm">
              {[
                { label: 'Arthropoda Gallery', to: '/collections/arthropoda' },
                { label: 'Chordata Gallery', to: '/collections/chordata' },
                { label: 'Mollusca Gallery', to: '/collections/mollusca' },
                { label: 'Cnidaria Gallery', to: '/collections/cnidaria' },
                { label: 'Echinodermata Gallery', to: '/collections/echinodermata' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-2 text-parchment/80 transition-colors hover:text-brass-light"
                  >
                    <span className="h-1 w-1 rotate-45 bg-brass/70" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div>
            <h3 className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Visiting & Contact
            </h3>
            <ul className="space-y-3 font-body text-sm text-parchment/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <span>
                  Department of Zoology, [Building / Wing], [College Name],
                  [City, State, Postal Code]
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <span>[zoology-museum@college.edu]</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <span>[+00 0000 000 000]</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <span>[Mon – Fri: 9:30 AM – 4:30 PM]</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Demonstration Disclaimer */}
        <div className="mt-12 rounded-sm border border-brass/30 bg-[#1a100a]/80 px-5 py-3.5 text-center">
          <p className="font-body text-xs leading-relaxed text-parchment/75">
            <span className="font-display text-[11px] uppercase tracking-[0.16em] text-brass-light">
              Demonstration Archive:
            </span>{' '}
            This catalogue displays scientifically accurate educational sample records
            for interface demonstration. It does not claim institutional ownership of
            these specimens. Reference imagery sourced from Wikimedia Commons under
            public domain and Creative Commons licences.
          </p>
        </div>

        <div className="brass-rule mt-8 opacity-40" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center font-body text-xs text-parchment/60 sm:flex-row sm:text-left">
          <p>
            © {year} [College Name Placeholder] — Department of Zoology Museum. All
            rights reserved.
          </p>
          <p className="font-display text-[10px] uppercase tracking-[0.2em] text-brass/75">
            The Zoological Archive · Est. Placeholder
          </p>
        </div>
      </div>
    </footer>
  );
};
