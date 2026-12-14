import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface IntroScreenProps {
  onStartExploring: () => void;
}

export function IntroScreen({ onStartExploring }: IntroScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.45, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#020609] overflow-hidden"
    >
      {/* Realistic Black Panther Neon Shadow Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/black-panther-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020609]/92 via-[#020609]/60 to-[#020609]/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020609] via-transparent to-[#020609]/75" />
      </div>

      <div className="pointer-events-none absolute -left-24 bottom-10 h-96 w-96 rounded-full bg-[#00A8FF]/16 blur-[160px]" />
      <div className="pointer-events-none absolute right-10 top-12 h-72 w-72 rounded-full bg-[#9CFF00]/10 blur-[150px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="font-display text-2xl sm:text-3xl tracking-[0.16em] text-transparent bg-clip-text bg-gradient-to-r from-[#00A8FF] to-[#9CFF00]">
                ALEXFLIX
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#A5B7C5]">
                NEON SHADOW ORIGINAL
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] tracking-[0.04em] text-white leading-[0.95] text-alexflix-glow"
            >
              {PROFILE.fullName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-[#9CFF00] font-semibold"
            >
              {PROFILE.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mx-auto lg:mx-0 max-w-xl text-sm sm:text-base text-[#A5B7C5] leading-relaxed"
            >
              {PROFILE.shortIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="pt-2"
            >
              <button
                type="button"
                onClick={onStartExploring}
                className="group inline-flex items-center gap-3 rounded-md bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00] px-8 py-4 font-display text-xl sm:text-2xl tracking-[0.12em] text-[#020609] shadow-[0_0_32px_rgba(0,168,255,0.45)] transition-all hover:scale-[1.04] hover:shadow-[0_0_44px_rgba(156,255,0,0.65)] cursor-pointer"
              >
                <Play className="h-5 w-5 fill-current" />
                START EXPLORING
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-60 sm:w-72 lg:w-[320px] overflow-hidden rounded-xl border border-[#00DFFF]/60 bg-[#061521] shadow-[0_24px_70px_rgba(0,168,255,0.3)] alexflix-glow-border">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/images/alex-profile.jpg"
                  alt="Alex Arputhanathan R"
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="border-t border-[#00A8FF]/25 bg-[#020609]/95 px-4 py-3 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00DFFF]">
                  M.E. · Ph.D. RESEARCH
                </span>
                <span className="h-2 w-2 rounded-full bg-[#9CFF00] animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
