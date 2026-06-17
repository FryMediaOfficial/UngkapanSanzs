import { useState, useRef, useCallback } from 'react';

const noButtonTexts = [
  'NO',
  'Are you sure?',
  'Think again 🥺',
  'Please? ❤️',
  'Try pressing YES 😭',
  'Give me a chance! 🙏',
  "You can't escape forever...",
  'Just one chance? 🥹',
  'Pretty please? 💕',
  "I won't give up! 💪",
  'The YES button loves you!',
  "...still here!",
  "You're breaking my heart! 💔",
  'One more try? 👉👈',
  "I'm not leaving! 😤",
];

interface ProposalProps {
  onComplete: () => void;
}

export default function Proposal({ onComplete }: ProposalProps) {
  const [noAttempts, setNoAttempts] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noButtonVisible, setNoButtonVisible] = useState(true);
  const [noButtonSystemError, setNoButtonSystemError] = useState(false);
  const [showYesCelebration, setShowYesCelebration] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveNoButton = useCallback(() => {
    if (noAttempts >= 14) return;

    setNoAttempts((prev) => prev + 1);

    if (containerRef.current) {
      const container = containerRef.current.getBoundingClientRect();
      const buttonSize = { width: 120, height: 48 };
      const padding = 20;

      // Calculate safe boundaries
      const maxX = container.width - buttonSize.width - padding * 2;
      const maxY = container.height - buttonSize.height - padding * 2;

      setNoButtonPos({
        x: Math.random() * maxX + padding,
        y: Math.random() * maxY + padding,
      });
    }
  }, [noAttempts]);

  const handleNoClick = () => {
    if (noAttempts >= 14) {
      setNoButtonVisible(false);
      setNoButtonSystemError(true);
    } else {
      moveNoButton();
    }
  };

  const handleYesClick = () => {
    setShowYesCelebration(true);
    setTimeout(onComplete, 3000);
  };

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      {/* Celebration overlay */}
      {showYesCelebration && (
        <>
          {/* Confetti */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(100)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 animate-float-up"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: '100%',
                  background: ['#7c3aed', '#ff4fa3', '#fbbf24', '#34d399', '#f87171'][
                    Math.floor(Math.random() * 5)
                  ],
                  animationDelay: `${Math.random() * 2}s`,
                  borderRadius: Math.random() > 0.5 ? '50%' : '0',
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
              />
            ))}
          </div>

          {/* Hearts */}
          {[...Array(20)].map((_, i) => (
            <div
              key={`heart-${i}`}
              className="absolute animate-float-up text-pink"
              style={{
                left: `${Math.random() * 100}%`,
                top: '100%',
                animationDelay: `${Math.random() * 1.5}s`,
                fontSize: `${Math.random() * 30 + 20}px`,
              }}
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          ))}

          {/* Sparkles */}
          {[...Array(30)].map((_, i) => (
            <div
              key={`sparkle-${i}`}
              className="absolute animate-sparkle text-yellow-400"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 1}s`,
                fontSize: `${Math.random() * 20 + 10}px`,
              }}
            >
              ✨
            </div>
          ))}
        </>
      )}

      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(124, 58, 237, 0.2) 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Question */}
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl gradient-text mb-16">
          Will you be my girlfriend?
        </h2>

        {/* Buttons container */}
        <div className="relative min-h-[400px] flex items-center justify-center">
          {/* YES button - always centered */}
          <button
            onClick={handleYesClick}
            className="relative px-12 py-4 text-xl md:text-2xl font-semibold rounded-full transition-all duration-300 hover:scale-110 animate-pulse-glow"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #ff4fa3)',
              color: 'white',
              zIndex: 10,
            }}
          >
            <span className="flex items-center gap-2">
              YES
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
          </button>

          {/* NO button - escapes */}
          {noButtonVisible ? (
            <button
              onMouseEnter={moveNoButton}
              onClick={handleNoClick}
              onTouchStart={(e) => {
                e.preventDefault();
                handleNoClick();
              }}
              className="absolute px-8 py-3 text-lg font-semibold rounded-full bg-gray-700/50 border border-gray-600 text-gray-400 transition-all duration-200 hover:bg-gray-600/60"
              style={{
                transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                left: '50%',
                top: '50%',
                marginLeft: '-60px',
                marginTop: '-24px',
              }}
            >
              {noButtonTexts[Math.min(noAttempts, noButtonTexts.length - 1)]}
            </button>
          ) : (
            <div className="absolute text-soft-white/60 font-body">
              <p className="text-lg mb-2">System Error:</p>
              <p className="text-sm text-red-400/80">NO button not found</p>
            </div>
          )}

          {/* System error message */}
          {noButtonSystemError && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-soft-white/40 text-sm">
              The NO button has exited the chat...
            </div>
          )}
        </div>

        {/* Completion message */}
        {showYesCelebration && (
          <div className="absolute inset-0 flex items-center justify-center bg-dark/80 backdrop-blur-sm transition-opacity animate-fade-in-up">
            <div className="text-center">
              <p className="font-display text-4xl md:text-6xl text-soft-white mb-4">
                You made me the happiest person!
              </p>
              <p className="font-handwritten text-2xl text-pink">
                I promise to cherish every moment with you
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
