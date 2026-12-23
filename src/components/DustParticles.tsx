import React, { useMemo } from 'react';

interface DustParticlesProps {
  count?: number;
  className?: string;
}

export const DustParticles: React.FC<DustParticlesProps> = ({
  count = 20,
  className = '',
}) => {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${4 + ((i * 5.7) % 92)}%`,
        top: `${16 + ((i * 11.3) % 74)}%`,
        size: 1.5 + (i % 3) * 0.9,
        duration: 10 + (i % 7) * 1.6,
        delay: (i % 6) * 1.15,
      })),
    [count]
  );

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="dust-particle absolute rounded-full bg-brass-light/55"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: '0 0 6px rgba(212, 166, 92, 0.55)',
          }}
        />
      ))}
    </div>
  );
};
