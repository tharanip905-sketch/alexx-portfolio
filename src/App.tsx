import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { HEADER_NAV_LINKS, type ExplorerProfile } from './data/portfolioData';
import { LoadingScreen } from './components/LoadingScreen';
import { IntroScreen } from './components/IntroScreen';
import { ProfileSelectScreen } from './components/ProfileSelectScreen';
import { ParticleField } from './components/ParticleField';
import { MouseGlow } from './components/MouseGlow';
import { Navbar } from './components/Navbar';
import { SceneTracker } from './components/SceneTracker';
import { HeroSection } from './components/HeroSection';
import { UniverseSection } from './components/UniverseSection';
import { TopMomentsSection } from './components/TopMomentsSection';
import { FullStorySection } from './components/FullStorySection';
import { PublicationsSection } from './components/PublicationsSection';
import { ResearchSection } from './components/ResearchSection';
import { TopPicksSection } from './components/TopPicksSection';
import { VideoIntroSection } from './components/VideoIntroSection';
import { ContactSection } from './components/ContactSection';
import { ContactModal } from './components/ContactModal';

const TRACKED_IDS = [...HEADER_NAV_LINKS.map((item) => item.id), 'video-intro'];

export function App() {
  const [stage, setStage] = useState<'intro' | 'profiles' | 'browse'>('intro');
  const [selectedProfile, setSelectedProfile] = useState<ExplorerProfile | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  useEffect(() => {
    if (stage !== 'browse') return;

    const sections = TRACKED_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > window.innerHeight * 0.65);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [stage]);

  const handleSelectProfile = (profile: ExplorerProfile) => {
    setSelectedProfile(profile);
    setStage('browse');
    setTimeout(() => {
      document.getElementById(profile.targetSection)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 180);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#020609] text-white">
        <LoadingScreen />

        <AnimatePresence mode="wait">
          {stage === 'intro' && (
            <IntroScreen key="intro" onStartExploring={() => setStage('profiles')} />
          )}

          {stage === 'profiles' && (
            <ProfileSelectScreen
              key="profiles"
              onSelectProfile={handleSelectProfile}
              onSkip={() => setStage('browse')}
            />
          )}
        </AnimatePresence>

        <ParticleField />
        <MouseGlow />
        <Navbar
          activeSection={activeSection}
          selectedProfile={selectedProfile}
          onOpenProfiles={() => setStage('profiles')}
        />
        <SceneTracker activeSection={activeSection} showBackToTop={showBackToTop} />

        <main className="relative z-20">
          <HeroSection />
          <UniverseSection />
          <TopMomentsSection />
          <FullStorySection />
          <PublicationsSection />
          <ResearchSection />
          <TopPicksSection />
          <VideoIntroSection />
          <ContactSection onOpenModal={() => setContactModalOpen(true)} />
        </main>

        <ContactModal open={contactModalOpen} onClose={() => setContactModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
