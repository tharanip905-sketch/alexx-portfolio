import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, Users, X } from 'lucide-react';
import { HEADER_NAV_LINKS, PROFILE, type ExplorerProfile } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  selectedProfile: ExplorerProfile | null;
  onOpenProfiles: () => void;
}

export function Navbar({ activeSection, selectedProfile, onOpenProfiles }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#00A8FF]/25 bg-[#020609]/92 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.75)]'
          : 'bg-gradient-to-b from-[#020609]/90 to-transparent border-b border-transparent'
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00]"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-10">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="group flex items-center gap-3 focus:outline-none cursor-pointer"
          aria-label="Go to Home"
        >
          <span className="font-display text-2xl sm:text-3xl tracking-[0.12em] text-transparent bg-clip-text bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00] transition-transform group-hover:scale-105">
            {PROFILE.brand}
          </span>
        </button>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {HEADER_NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                  isActive ? 'text-[#00DFFF] font-semibold' : 'text-[#A5B7C5] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="alexflix-nav-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#00A8FF] to-[#9CFF00]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenProfiles}
            title="Switch Explorer Profile"
            className="inline-flex items-center gap-2 rounded-md border border-[#00A8FF]/45 bg-[#061521] px-3 py-1.5 text-xs font-medium text-[#A5B7C5] hover:border-[#9CFF00] hover:text-white transition-colors cursor-pointer"
          >
            <Users className="h-3.5 w-3.5 text-[#9CFF00]" />
            <span className="hidden sm:inline">
              {selectedProfile ? selectedProfile.name : 'Profiles'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#00A8FF]/45 bg-[#061521] text-[#00DFFF] hover:border-[#9CFF00] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden border-t border-[#00A8FF]/25 bg-[#020609]/98 backdrop-blur-xl"
          >
            <div className="flex flex-col px-5 py-4 gap-1">
              {HEADER_NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center justify-between rounded-md px-3.5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-[#00345B]/55 text-[#00DFFF] border border-[#00A8FF]/50'
                        : 'text-[#A5B7C5] hover:bg-[#061521]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#9CFF00]" />}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
