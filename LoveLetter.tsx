import { useState, useRef } from 'react';

interface LoveLetterProps {
  isActive: boolean;
}

export default function LoveLetter({ isActive }: LoveLetterProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const envelopeRef = useRef<HTMLDivElement>(null);

  const handleOpenEnvelope = () => {
    if (isOpened || isOpening) return;
    setIsOpening(true);

    // Sequence the animations
    setTimeout(() => setIsOpened(true), 800);
  };

  const letterContent = `My dearest,

I don't know when it started exactly. Maybe it was the way you smile, or the way you make everything feel lighter.

But somewhere along the way, you became the person I think about when I wake up.

You became the reason I look forward to tomorrow.

These feelings grew quietly, but now they're too loud to ignore.

I needed you to know.

Forever yours,
Someone who cares deeply`;

  return (
    <section className={`relative py-32 px-6 transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-3xl mx-auto text-center">
        {/* Section title */}
        <div className="mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl gradient-text mb-4">
            A Letter For You
          </h2>
          <p className="font-body text-lg text-soft-white/70">
            Click the envelope to open
          </p>
        </div>

        {/* Envelope container */}
        <div ref={envelopeRef} className="relative w-full max-w-lg mx-auto">
          {/* Envelope body */}
          <div
            className={`relative cursor-pointer transition-all duration-500 ${
              isOpening ? 'scale-90' : 'hover:scale-105'
            }`}
            onClick={handleOpenEnvelope}
          >
            {/* Envelope back */}
            <div className="relative aspect-[4/3] glassmorphism rounded-lg overflow-hidden">
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <pattern id="hearts" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path
                      d="M10 4C10 2 8 0 6 0S2 2 2 4c0 3 4 6 8 10 4-4 8-7 8-10 0-2-2-4-4-4s-4 2-4 4z"
                      fill="url(#heartGradient)"
                      transform="scale(0.3)"
                    />
                  </pattern>
                  <defs>
                    <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#ff4fa3" />
                    </linearGradient>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#hearts)" />
                </svg>
              </div>

              {/* Envelope inner glow */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isOpening ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background: 'radial-gradient(circle at center, rgba(255, 79, 163, 0.2), transparent 70%)',
                }}
              />

              {/* Wax seal */}
              {!isOpened && (
                <div
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                    isOpening ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
                  }`}
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-pink to-deep-purple flex items-center justify-center animate-pulse-glow">
                    <svg className="w-8 h-8 md:w-10 md:h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Click hint */}
              {!isOpened && !isOpening && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-soft-white/60 font-body text-sm animate-bounce">
                  Click to open
                </div>
              )}
            </div>

            {/* Letter (slides out of envelope) */}
            <div
              className={`absolute inset-x-6 transition-all duration-1000 ease-out ${
                isOpened ? 'top-[-300px] md:top-[-350px] opacity-100' : 'top-1/2 opacity-0 pointer-events-none'
              }`}
            >
              <div className="relative bg-white rounded-lg shadow-2xl p-6 md:p-10 transform perspective-1000">
                {/* Paper texture */}
                <div
                  className="absolute inset-0 opacity-10 rounded-lg"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }}
                />

                {/* Letter content */}
                <div className="relative">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <span className="font-handwritten text-3xl md:text-4xl text-pink">For You</span>
                  </div>

                  {/* Letter body */}
                  <div className="font-body text-gray-800 text-sm md:text-base leading-relaxed whitespace-pre-line">
                    {letterContent}
                  </div>

                  {/* Decorative corner */}
                  <div className="absolute -bottom-2 -right-2 w-16 h-16 opacity-30">
                    <svg viewBox="0 0 50 50" className="w-full h-full text-pink">
                      <path
                        d="M25 5C25 2.5 22.5 0 20 0S15 2.5 15 5c0 5 5 10 10 15C30 15 35 10 35 5c0-2.5-2.5-5-5-5S25 2.5 25 5z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </div>

                {/* Paper shadow */}
                <div className="absolute inset-0 rounded-lg shadow-inner pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Floating hearts after opening */}
          {isOpened && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute animate-float-up"
                  style={{
                    animationDelay: `${i * 0.3}s`,
                    left: `${(i - 2) * 30}px`,
                  }}
                >
                  <svg className="w-6 h-6 text-pink" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
