import { useState, useEffect, useCallback } from 'react';
import StarField from './components/StarField';
import CinematicIntro from './components/CinematicIntro';
import MemoryTimeline from './components/MemoryTimeline';
import PhotoGallery from './components/PhotoGallery';
import LoveLetter from './components/LoveLetter';
import EmotionalBuildup from './components/EmotionalBuildup';
import Confession from './components/Confession';
import Proposal from './components/Proposal';
import HappyEnding from './components/HappyEnding';

type JourneyPhase =
  | 'intro'
  | 'memories'
  | 'gallery'
  | 'letter'
  | 'buildup'
  | 'confession'
  | 'proposal'
  | 'ending';

function App() {
  const [phase, setPhase] = useState<JourneyPhase>('intro');
  const [visibleSections, setVisibleSections] = useState<Set<JourneyPhase>>(new Set(['intro']));

  const handleStart = useCallback(() => {
    setPhase('memories');
    setTimeout(() => {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }, 100);
  }, []);

  const handleBuildupComplete = useCallback(() => {
    setPhase('confession');
  }, []);

  const handleConfessionComplete = useCallback(() => {
    setPhase('proposal');
  }, []);

  const handleProposalComplete = useCallback(() => {
    setPhase('ending');
  }, []);

  useEffect(() => {
    // Initialize sections after mount
    const timer = setTimeout(() => {
      setVisibleSections((prev) => new Set(prev));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisibleSections((prev) => {
        const newSet = new Set(prev);
        if (phase === 'intro' || newSet.has('intro')) newSet.add('intro');
        if (['memories', 'gallery', 'letter', 'buildup', 'confession', 'proposal', 'ending'].includes(phase)) {
          newSet.add('memories');
        }
        if (['gallery', 'letter', 'buildup', 'confession', 'proposal', 'ending'].includes(phase)) {
          newSet.add('gallery');
        }
        if (['letter', 'buildup', 'confession', 'proposal', 'ending'].includes(phase)) {
          newSet.add('letter');
        }
        if (['buildup', 'confession', 'proposal', 'ending'].includes(phase)) {
          newSet.add('buildup');
        }
        if (['confession', 'proposal', 'ending'].includes(phase)) {
          newSet.add('confession');
        }
        if (['proposal', 'ending'].includes(phase)) {
          newSet.add('proposal');
        }
        if (phase === 'ending') {
          newSet.add('ending');
        }
        return newSet;
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [phase]);

  const getStarFieldIntensity = () => {
    if (phase === 'ending') return 1.5;
    return 1;
  };

  const getStarFieldBrightness = () => {
    switch (phase) {
      case 'buildup':
        return 0.8;
      case 'confession':
        return 1.2;
      case 'proposal':
      case 'ending':
        return 1.5;
      default:
        return 1;
    }
  };

  const showAurora = phase === 'ending' || phase === 'proposal';
  const showParticles = phase !== 'ending';

  return (
    <div className="relative min-h-screen bg-dark">
      {/* Animated star field background */}
      <StarField
        intensity={getStarFieldIntensity()}
        brightness={getStarFieldBrightness()}
        showParticles={showParticles}
        showAurora={showAurora}
      />

      {/* Main content */}
      <main className="relative z-10">
        {/* Section 1: Cinematic Intro */}
        {visibleSections.has('intro') && (
          <div id="intro">
            <CinematicIntro onStart={handleStart} />
          </div>
        )}

        {/* Section 2: Memory Timeline */}
        {visibleSections.has('memories') && (
          <div id="memories">
            <MemoryTimeline isActive={phase !== 'intro'} />
          </div>
        )}

        {/* Section 3: Photo Gallery */}
        {visibleSections.has('gallery') && (
          <div id="gallery">
            <PhotoGallery isActive={['gallery', 'letter', 'buildup', 'confession', 'proposal', 'ending'].includes(phase)} />
          </div>
        )}

        {/* Section 4: Love Letter */}
        {visibleSections.has('letter') && (
          <div id="letter">
            <LoveLetter isActive={['letter', 'buildup', 'confession', 'proposal', 'ending'].includes(phase)} />
          </div>
        )}

        {/* Section 5: Emotional Buildup */}
        {visibleSections.has('buildup') && (
          <div id="buildup">
            <EmotionalBuildup
              isActive={['buildup', 'confession', 'proposal', 'ending'].includes(phase)}
              onComplete={handleBuildupComplete}
            />
          </div>
        )}

        {/* Section 6: Confession */}
        {visibleSections.has('confession') && (
          <div id="confession">
            <Confession
              isActive={['confession', 'proposal', 'ending'].includes(phase)}
              onComplete={handleConfessionComplete}
            />
          </div>
        )}

        {/* Section 7: Proposal */}
        {visibleSections.has('proposal') && (
          <div id="proposal">
            <Proposal onComplete={handleProposalComplete} />
          </div>
        )}

        {/* Section 8: Happy Ending */}
        {visibleSections.has('ending') && (
          <div id="ending" className="min-h-screen">
            <HappyEnding />
          </div>
        )}
      </main>

      {/* Progress indicator */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3">
        {['intro', 'memories', 'gallery', 'letter', 'buildup', 'confession', 'proposal', 'ending'].map(
          (step) => (
            <div
              key={step}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                visibleSections.has(step as JourneyPhase)
                  ? 'bg-gradient-to-r from-purple to-pink'
                  : 'bg-white/20'
              }`}
              title={step}
            />
          )
        )}
      </div>
    </div>
  );
}

export default App;
