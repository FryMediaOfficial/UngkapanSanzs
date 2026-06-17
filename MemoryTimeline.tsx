import { useEffect, useRef, useState } from 'react';

interface Memory {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
}

const memories: Memory[] = [
  {
    id: 1,
    title: 'The Day We Met',
    description: 'I still remember that moment like it was yesterday. A simple encounter that would change everything.',
    date: 'Spring 2024',
    image: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    title: 'Our First Conversation',
    description: 'We talked for hours without realizing time was passing. Every word felt like a small treasure.',
    date: 'Spring 2024',
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    title: 'The First Time You Made Me Smile',
    description: 'Your smile was contagious. In that moment, I knew there was something special about you.',
    date: 'Summer 2024',
    image: 'https://images.pexels.com/photos/1034412/pexels-photo-1034412.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    title: 'Moments I Still Remember',
    description: 'All the little things you did, the way you laughed, the way you cared... they became etched in my heart.',
    date: 'Fall 2024',
    image: 'https://images.pexels.com/photos/1457872/pexels-photo-1457872.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

interface MemoryTimelineProps {
  isActive: boolean;
}

export default function MemoryTimeline({ isActive }: MemoryTimelineProps) {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isActive) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const cardId = parseInt(entry.target.getAttribute('data-card-id') || '0');
          if (entry.isIntersecting && cardId > 0) {
            setVisibleCards((prev) => {
              if (!prev.includes(cardId)) {
                return [...prev, cardId];
              }
              return prev;
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    const cards = sectionRef.current?.querySelectorAll('.memory-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [isActive]);

  return (
    <section ref={sectionRef} className="relative min-h-screen py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl gradient-text mb-4">
            Our Story
          </h2>
          <p className="font-body text-lg text-soft-white/70">
            Moments that brought us closer together
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple via-pink to-purple opacity-30 hidden md:block" />

          {/* Memory cards */}
          {memories.map((memory, index) => (
            <div
              key={memory.id}
              data-card-id={memory.id}
              className={`memory-card relative mb-16 md:mb-24 transition-all duration-1000 ease-out ${
                visibleCards.includes(memory.id)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Image */}
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="relative group w-full max-w-md">
                    <div
                      className="absolute -inset-2 bg-gradient-to-r from-purple to-pink rounded-2xl opacity-0 blur-xl group-hover:opacity-50 transition-opacity duration-500"
                    />
                    <div className="relative glassmorphism rounded-xl overflow-hidden">
                      <img
                        src={memory.image}
                        alt={memory.title}
                        className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                    </div>
                    {/* Date badge */}
                    <div className="absolute bottom-4 left-4 px-4 py-1 glassmorphism rounded-full text-sm font-body text-soft-white/80">
                      {memory.date}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                  <div className="max-w-md">
                    <div className="font-handwritten text-2xl text-purple mb-2">
                      Chapter {memory.id}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl text-soft-white mb-4">
                      {memory.title}
                    </h3>
                    <p className="font-body text-soft-white/70 leading-relaxed">
                      {memory.description}
                    </p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 hidden md:block ${
                    index % 2 === 0 ? 'md:left-1/2' : 'md:left-1/2'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-gradient-to-r from-purple to-pink transition-all duration-500 ${
                      visibleCards.includes(memory.id) ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
