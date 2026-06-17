import { useState, useEffect } from 'react';

interface CinematicIntroProps {
  onStart: () => void;
}

export default function CinematicIntro({ onStart }: CinematicIntroProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [showButton, setShowButton] = useState(false);
  const [isTyping, setIsTyping] = useState(true);

  const lines = [
    'Hi...',
    "I have something important to tell you.",
    "Please stay until the end.",
  ];

  useEffect(() => {
    if (currentLine >= lines.length) {
      setTimeout(() => setShowButton(true), 500);
      return;
    }

    const currentText = lines[currentLine];
    let charIndex = 0;
    setIsTyping(true);

    const typeInterval = setInterval(() => {
      if (charIndex <= currentText.length) {
        setDisplayedText(currentText.substring(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        setTimeout(() => {
          setCurrentLine(prev => prev + 1);
          setDisplayedText('');
        }, 1500);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentLine, lines]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6">
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Animated text container */}
        <div className="min-h-[200px] flex items-center justify-center">
          <h1 className="font-display text-3xl md:text-5xl lg:text-6xl text-soft-white leading-relaxed">
            <span className="inline-block">
              {displayedText}
              {isTyping && (
                <span className="inline-block w-[3px] h-[1em] bg-pink ml-1 animate-pulse" />
              )}
            </span>
          </h1>
        </div>

        {/* Start button */}
        <div
          className={`transition-all duration-1000 ease-out ${
            showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button
            onClick={onStart}
            className="group relative px-10 py-4 font-body text-lg md:text-xl bg-transparent border-2 border-purple rounded-full text-soft-white glow-button overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              Start Our Story
              <svg
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple to-pink opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </button>
        </div>
      </div>

      {/* Decorative floating elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-soft-white opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
