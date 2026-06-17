import { useEffect, useRef, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  animationDelay: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
}

interface StarFieldProps {
  intensity?: number;
  showParticles?: boolean;
  brightness?: number;
  showAurora?: boolean;
}

export default function StarField({ intensity = 1, showParticles = true, brightness = 1, showAurora = false }: StarFieldProps) {
  const [stars] = useState<Star[]>(() =>
    Array.from({ length: Math.floor(150 * intensity) }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.7 + 0.3,
      animationDelay: Math.random() * 3,
    }))
  );

  const [particles, setParticles] = useState<Particle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showParticles) return;

    const createParticle = () => {
      const particle: Particle = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        y: 110,
        size: Math.random() * 3 + 1,
        speedY: Math.random() * 0.5 + 0.3,
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.6 + 0.2,
      };
      return particle;
    };

    const interval = setInterval(() => {
      setParticles(prev => {
        const newParticles = [...prev, createParticle()];
        return newParticles.filter(p => p.y > -10);
      });
    }, 300);

    const animationFrame = setInterval(() => {
      setParticles(prev =>
        prev
          .map(p => ({
            ...p,
            y: p.y - p.speedY,
            x: p.x + p.speedX,
          }))
          .filter(p => p.y > -10)
      );
    }, 50);

    return () => {
      clearInterval(interval);
      clearInterval(animationFrame);
    };
  }, [showParticles]);

  const moonGlow = `rgba(255, 255, 255, ${0.3 * brightness})`;

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Base gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, rgba(20, 10, 30, 1) 0%, rgba(5, 5, 5, 1) 100%)`,
        }}
      />

      {/* Aurora effect */}
      {showAurora && (
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `linear-gradient(180deg, transparent 0%, rgba(124, 58, 237, 0.2) 30%, rgba(255, 79, 163, 0.15) 50%, transparent 100%)`,
            backgroundSize: '200% 200%',
            animation: 'aurora 8s ease infinite',
          }}
        />
      )}

      {/* Moon */}
      <div
        className="absolute top-[10%] right-[15%] w-16 h-16 md:w-24 md:h-24 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(200, 200, 220, 0.6))`,
          boxShadow: `0 0 40px ${moonGlow}, 0 0 80px ${moonGlow}, 0 0 120px ${moonGlow}`,
        }}
      />

      {/* Stars */}
      {stars.map(star => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity * brightness,
            animation: `twinkle 3s ease-in-out infinite`,
            animationDelay: `${star.animationDelay}s`,
          }}
        />
      ))}

      {/* Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            background: `radial-gradient(circle, rgba(255, 79, 163, 0.8), rgba(124, 58, 237, 0.4))`,
          }}
        />
      ))}

      {/* Subtle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%)`,
        }}
      />
    </div>
  );
}
