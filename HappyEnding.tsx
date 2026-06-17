import { useState, useEffect } from 'react';

interface Firework {
  id: number;
  x: number;
  y: number;
  color: string;
  particles: number;
}

interface Heart {
  id: number;
  x: number;
  size: number;
  delay: number;
}

interface Petal {
  id: number;
  x: number;
  delay: number;
  size: number;
  rotation: number;
}

export default function HappyEnding() {
  const [fireworks, setFireworks] = useState<Firework[]>([]);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [petals, setPetals] = useState<Petal[]>([]);
  const [messageVisible, setMessageVisible] = useState(false);
  const [coupleVisible, setCoupleVisible] = useState(false);

  const fireworkColors = ['#7c3aed', '#ff4fa3', '#fbbf24', '#34d399', '#f87171', '#60a5fa'];

  useEffect(() => {
    // Create fireworks continuously
    const fireworkInterval = setInterval(() => {
      const newFirework: Firework = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 60 + 10,
        color: fireworkColors[Math.floor(Math.random() * fireworkColors.length)],
        particles: Math.floor(Math.random() * 20) + 20,
      };
      setFireworks((prev) => [...prev.slice(-10), newFirework]);
    }, 800);

    // Create floating hearts
    const heartInterval = setInterval(() => {
      const newHeart: Heart = {
        id: Date.now(),
        x: Math.random() * 100,
        size: Math.random() * 20 + 15,
        delay: Math.random() * 2,
      };
      setHearts((prev) => [...prev.slice(-20), newHeart]);
    }, 500);

    // Create rose petals
    const petalInterval = setInterval(() => {
      const newPetal: Petal = {
        id: Date.now(),
        x: Math.random() * 100,
        delay: Math.random() * 3,
        size: Math.random() * 15 + 10,
        rotation: Math.random() * 360,
      };
      setPetals((prev) => [...prev.slice(-30), newPetal]);
    }, 300);

    // Show messages with delay
    setTimeout(() => setMessageVisible(true), 500);
    setTimeout(() => setCoupleVisible(true), 1000);

    return () => {
      clearInterval(fireworkInterval);
      clearInterval(heartInterval);
      clearInterval(petalInterval);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Aurora background */}
      <div
        className="absolute inset-0 animate-aurora"
        style={{
          background: 'linear-gradient(180deg, rgba(124, 58, 237, 0.3) 0%, rgba(255, 79, 163, 0.2) 50%, transparent 100%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Stars (brighter) */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              opacity: Math.random() * 0.8 + 0.2,
              animation: `twinkle ${2 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Fireworks */}
      {fireworks.map((fw) => (
        <div
          key={fw.id}
          className="absolute pointer-events-none"
          style={{
            left: `${fw.x}%`,
            top: `${fw.y}%`,
          }}
        >
          {/* Firework burst */}
          {[...Array(fw.particles)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-firework"
              style={{
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                backgroundColor: fw.color,
                transform: `rotate(${(360 / fw.particles) * i}deg) translateY(-80px)`,
                animationDelay: `${Math.random() * 0.3}s`,
              }}
            />
          ))}
        </div>
      ))}

      {/* Floating hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-up pointer-events-none"
          style={{
            left: `${heart.x}%`,
            bottom: '-50px',
            animationDelay: `${heart.delay}s`,
          }}
        >
          <svg
            className="text-pink"
            fill="currentColor"
            viewBox="0 0 24 24"
            style={{ width: heart.size, height: heart.size }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}

      {/* Rose petals */}
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-float-up pointer-events-none"
          style={{
            left: `${petal.x}%`,
            bottom: '-30px',
            animationDelay: `${petal.delay}s`,
            animationDuration: '6s',
          }}
        >
          <div
            className="bg-gradient-to-br from-pink/80 to-rose-600/60 rounded-full"
            style={{
              width: petal.size,
              height: petal.size * 1.5,
              transform: `rotate(${petal.rotation}deg)`,
              borderRadius: '50% 50% 30% 70%',
            }}
          />
        </div>
      ))}

      {/* Sparkles */}
      {[...Array(40)].map((_, i) => (
        <div
          key={`sparkle-${i}`}
          className="absolute animate-sparkle pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        >
          <span className="text-yellow-300 text-xl">✨</span>
        </div>
      ))}

      {/* Content container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Couple silhouette */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 bottom-0 transition-all duration-1000 ${
            coupleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
          style={{ zIndex: 5 }}
        >
          <svg viewBox="0 0 200 200" className="w-[300px] h-[200px]">
            {/* Couple silhouette */}
            <defs>
              <linearGradient id="coupleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ff4fa3" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            {/* First figure */}
            <ellipse cx="60" cy="50" rx="20" ry="22" fill="url(#coupleGradient)" />
            <path
              d="M60 72 C40 72, 30 100, 25 140 L95 140 C90 100, 80 72, 60 72"
              fill="url(#coupleGradient)"
            />
            {/* Second figure */}
            <ellipse cx="140" cy="50" rx="20" ry="22" fill="url(#coupleGradient)" />
            <path
              d="M140 72 C120 72, 110 100, 105 140 L175 140 C170 100, 160 72, 140 72"
              fill="url(#coupleGradient)"
            />
            {/* Heart between them */}
            <path
              d="M100 100 C100 95, 95 90, 90 90 S80 95, 80 100 C80 107, 100 120, 100 120 C100 120, 120 107, 120 100 C120 95, 115 90, 110 90 S100 95, 100 100z"
              fill="url(#coupleGradient)"
              className="animate-heartbeat"
            />
          </svg>
        </div>

        {/* Message */}
        <div
          className={`transition-all duration-1000 ${
            messageVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl gradient-text mb-8">
            The Beginning
          </h2>
          <p className="font-body text-xl md:text-2xl text-soft-white leading-relaxed mb-6">
            Thank you for giving us a chance to create beautiful memories together.
          </p>
          <p className="font-handwritten text-2xl md:text-3xl text-pink">
            I'll cherish every moment with you forever.
          </p>
        </div>
      </div>

      {/* Soft gradient overlay at bottom */}
      <div
        className="absolute bottom-0 inset-x-0 h-48 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(5, 5, 5, 0.8), transparent)',
        }}
      />
    </section>
  );
}
