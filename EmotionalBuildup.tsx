import { useState, useEffect, useRef } from 'react';

const sentences = [
  'At first...',
  'I thought it was nothing.',
  'But day after day...',
  'You became someone special.',
];

interface EmotionalBuildupProps {
  isActive: boolean;
  onComplete: () => void;
}

export default function EmotionalBuildup({ isActive, onComplete }: EmotionalBuildupProps) {
  const [visibleSentences, setVisibleSentences] = useState<number[]>([]);
  const [currentOpacity, setCurrentOpacity] = useState(0.3);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isActive) return;

    // Animate sentences appearing one by one
    const timer = setInterval(() => {
      setVisibleSentences((prev) => {
        const nextIndex = prev.length;
        if (nextIndex < sentences.length) {
          return [...prev, nextIndex];
        }
        clearInterval(timer);
        return prev;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;

    // Gradually brighten the background
    const brightnessTimer = setInterval(() => {
      setCurrentOpacity((prev) => {
        if (prev < 0.7) return prev + 0.05;
        return prev;
      });
    }, 500);

    return () => clearInterval(brightnessTimer);
  }, [isActive]);

  useEffect(() => {
    if (visibleSentences.length === sentences.length && isActive) {
      const timer = setTimeout(onComplete, 2000);
      return () => clearTimeout(timer);
    }
  }, [visibleSentences, isActive, onComplete]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center px-6 py-24"
    >
      {/* Brightening overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(124, 58, 237, ${currentOpacity * 0.3}) 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Sentences */}
        <div className="space-y-8 md:space-y-12">
          {sentences.map((sentence, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ease-out ${
                visibleSentences.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <p
                className="font-display text-3xl md:text-5xl lg:text-6xl"
                style={{
                  background: `linear-gradient(135deg, rgba(245, 245, 245, ${index === visibleSentences.length - 1 ? 1 : 0.8}), rgba(255, 79, 163, ${index === visibleSentences.length - 1 ? 1 : 0.6}))`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {sentence}
              </p>
            </div>
          ))}
        </div>

        {/* Subtle particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-pink/50"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float 6s ease-in-out infinite`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
