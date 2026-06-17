import { useState, useEffect } from 'react';

const confessionLines = [
  'I like you.',
  'Not just as a friend.',
  'I want to be honest with my feelings.',
];

interface ConfessionProps {
  isActive: boolean;
  onComplete: () => void;
}

export default function Confession({ isActive, onComplete }: ConfessionProps) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [particleIntensity, setParticleIntensity] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    // Animate confession lines
    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        const nextIndex = prev.length;
        if (nextIndex < confessionLines.length) {
          return [...prev, nextIndex];
        }
        clearInterval(timer);
        return prev;
      });
    }, 2500);

    return () => clearInterval(timer);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;

    // Increase particle intensity
    const intensityTimer = setInterval(() => {
      setParticleIntensity((prev) => {
        if (prev < 1) return prev + 0.1;
        return prev;
      });
    }, 500);

    return () => clearInterval(intensityTimer);
  }, [isActive]);

  useEffect(() => {
    if (visibleLines.length === confessionLines.length && isActive) {
      const timer = setTimeout(onComplete, 2500);
      return () => clearTimeout(timer);
    }
  }, [visibleLines, isActive, onComplete]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      {/* Dark overlay that fades */}
      <div
        className="absolute inset-0 transition-opacity duration-2000"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(5, 5, 5, 0.8) 100%)',
        }}
      />

      {/* Intensifying particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(Math.floor(50 * particleIntensity))].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              background: `radial-gradient(circle, ${Math.random() > 0.5 ? 'rgba(124, 58, 237, 0.8)' : 'rgba(255, 79, 163, 0.8)'}, transparent)`,
              animation: `twinkle ${2 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Confession lines */}
        <div className="space-y-12 md:space-y-16">
          {confessionLines.map((line, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ease-out ${
                visibleLines.includes(index)
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              <p
                className={`font-display text-4xl md:text-6xl lg:text-7xl ${
                  index === 0 ? 'text-soft-white' : 'text-soft-white/90'
                }`}
                style={{
                  textShadow: index === 0
                    ? '0 0 40px rgba(255, 79, 163, 0.5), 0 0 80px rgba(124, 58, 237, 0.3)'
                    : 'none',
                }}
              >
                {line}
              </p>

              {/* Heartbeat effect for main confession */}
              {index === 0 && visibleLines.includes(index) && (
                <div className="mt-8 flex justify-center">
                  <div className="animate-heartbeat">
                    <svg className="w-12 h-12 text-pink" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Subtle glow at center */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none transition-opacity duration-1000"
          style={{
            background: 'radial-gradient(circle, rgba(255, 79, 163, 0.1) 0%, transparent 70%)',
            opacity: visibleLines.length > 0 ? 1 : 0,
          }}
        />
      </div>
    </section>
  );
}
