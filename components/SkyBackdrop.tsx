import React, { useMemo } from 'react';

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  color: string;
}

const STARS: StarSpec[] = Array.from({ length: 85 }, (_, i) => {
  const seed1 = ((i * 73 + 19) % 1000) / 10;
  const seed2 = ((i * 137 + 43) % 920) / 10;
  const size = i % 7 === 0 ? 3 : i % 3 === 0 ? 2 : 1.4;
  const colors = ['#FFFFFF', '#E0F2FE', '#BAE6FD', '#FDE68A'];
  return {
    id: i,
    left: `${seed1}%`,
    top: `${seed2}%`,
    size,
    delay: `${((i * 0.37) % 5).toFixed(2)}s`,
    duration: `${(2.6 + (i % 5) * 0.7).toFixed(2)}s`,
    color: colors[i % colors.length],
  };
});

export const SkyBackdrop: React.FC = () => {
  const stars = useMemo(() => STARS, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden no-print print:hidden"
      aria-hidden="true"
    >
      {/* DAY SKY (Clean Light-Blue Civil Aviation Atmosphere) */}
      <div className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-700">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 50% at 80% 0%, rgba(186, 230, 253, 0.55) 0%, transparent 65%), radial-gradient(ellipse 50% 45% at 12% 15%, rgba(254, 243, 199, 0.35) 0%, transparent 60%), linear-gradient(180deg, #F0F9FF 0%, #FFFFFF 75%)',
          }}
        />
      </div>

      {/* NIGHT SKY (Moon + Twinkling Stars) */}
      <div className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-700">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 60% at 82% 12%, rgba(30, 64, 175, 0.32) 0%, transparent 60%), radial-gradient(ellipse 65% 50% at 15% 80%, rgba(14, 116, 144, 0.22) 0%, transparent 60%), linear-gradient(180deg, #020817 0%, #061329 45%, #0A1D3D 100%)',
          }}
        />

        <div className="absolute inset-0">
          {stars.map((s) => (
            <span
              key={s.id}
              className="night-star absolute rounded-full"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                backgroundColor: s.color,
                boxShadow: s.size > 2 ? `0 0 ${s.size * 3}px ${s.color}` : undefined,
                animationDelay: s.delay,
                animationDuration: s.duration,
              }}
            />
          ))}
        </div>

        <span className="shooting-star shooting-star-1" />
        <span className="shooting-star shooting-star-2" />

        {/* Luminous Moon */}
        <div className="hidden sm:block absolute top-20 right-[8%] w-20 h-20 md:w-28 md:h-28 opacity-75">
          <div
            className="absolute -inset-10 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(224, 242, 254, 0.22) 0%, rgba(125, 211, 252, 0.08) 45%, transparent 72%)',
            }}
          />
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full drop-shadow-[0_0_24px_rgba(186,230,253,0.4)]"
          >
            <defs>
              <radialGradient id="amsMoonSurface" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="55%" stopColor="#E0F2FE" />
                <stop offset="100%" stopColor="#93C5FD" />
              </radialGradient>
            </defs>
            <circle cx="60" cy="60" r="40" fill="url(#amsMoonSurface)" />
            <circle cx="46" cy="48" r="6.5" fill="#BAE6FD" fillOpacity="0.38" />
            <circle cx="71" cy="53" r="4.5" fill="#93C5FD" fillOpacity="0.32" />
            <circle cx="56" cy="72" r="8" fill="#93C5FD" fillOpacity="0.28" />
            <circle cx="75" cy="71" r="3.5" fill="#BAE6FD" fillOpacity="0.3" />
          </svg>
        </div>
      </div>
    </div>
  );
};
