import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { HEADER_NAV_LINKS } from '../data/portfolioData';

interface SceneTrackerProps {
  activeSection: string;
  showBackToTop: boolean;
}

export function SceneTracker({ activeSection, showBackToTop }: SceneTrackerProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <aside
        aria-label="Section indicator"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3"
      >
        {HEADER_NAV_LINKS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="group flex items-center gap-2.5 focus:outline-none cursor-pointer"
              aria-label={`Jump to ${item.label}`}
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-widest transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 text-[#9CFF00] translate-x-0'
                    : 'opacity-0 translate-x-2 text-[#A5B7C5] group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-6 w-1.5 bg-gradient-to-b from-[#00DFFF] to-[#9CFF00] shadow-[0_0_10px_#9CFF00]'
                    : 'h-2 w-1.5 bg-[#061521] border border-[#00A8FF]/35 group-hover:bg-[#00DFFF]'
                }`}
              />
            </button>
          );
        })}
      </aside>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            onClick={() => scrollTo('home')}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#00DFFF]/65 bg-[#061521]/90 text-[#00DFFF] shadow-[0_0_24px_rgba(0,168,255,0.4)] backdrop-blur-md transition-all hover:scale-110 hover:border-[#9CFF00] hover:text-[#9CFF00] cursor-pointer"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
