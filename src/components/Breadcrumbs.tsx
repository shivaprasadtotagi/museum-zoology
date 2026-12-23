import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  tone = 'dark',
}) => {
  const linkColor =
    tone === 'dark'
      ? 'text-brass-light/85 hover:text-brass-light'
      : 'text-mahogany/80 hover:text-dark-wood';
  const currentColor = tone === 'dark' ? 'text-ivory' : 'text-dark-wood font-semibold';
  const sepColor = tone === 'dark' ? 'text-brass/50' : 'text-walnut/60';

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 font-display text-xs uppercase tracking-[0.14em]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className={`h-3.5 w-3.5 ${sepColor}`} aria-hidden="true" />
              )}
              {isLast || !item.to ? (
                <span className={currentColor} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`transition-colors ${linkColor}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
