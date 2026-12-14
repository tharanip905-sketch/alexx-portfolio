import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, User } from 'lucide-react';
import { EXPLORER_PROFILES, type ExplorerProfile } from '../data/portfolioData';

interface ProfileSelectScreenProps {
  onSelectProfile: (profile: ExplorerProfile) => void;
  onSkip: () => void;
}

const profileIcons = {
  professional: User,
  research: BookOpen,
  academic: GraduationCap,
  achievements: Award,
};

export function ProfileSelectScreen({ onSelectProfile, onSkip }: ProfileSelectScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.35 } }}
      className="fixed inset-0 z-[85] flex flex-col items-center justify-center bg-[#020609] px-6 py-10 overflow-y-auto"
    >
      <div className="pointer-events-none absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-[#00A8FF]/15 to-transparent" />

      <div className="relative z-10 w-full max-w-4xl text-center">
        <p className="font-display text-2xl sm:text-3xl tracking-[0.16em] text-transparent bg-clip-text bg-gradient-to-r from-[#00A8FF] to-[#9CFF00] mb-4">
          ALEXFLIX
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-4xl sm:text-6xl tracking-[0.06em] text-white"
        >
          WHO&apos;S EXPLORING?
        </motion.h2>
        <p className="mt-2 text-sm text-[#A5B7C5]">
          Select a profile view to jump straight into Alex Arputhanathan R&apos;s journey.
        </p>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
          {EXPLORER_PROFILES.map((prof, idx) => {
            const Icon = profileIcons[prof.id];
            return (
              <motion.button
                key={prof.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 * idx }}
                whileHover={{ y: -6, scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectProfile(prof)}
                className="group flex flex-col items-center text-center focus:outline-none cursor-pointer"
              >
                <div
                  className={`relative flex aspect-square w-full max-w-[165px] items-center justify-center overflow-hidden rounded-xl border-2 border-[#00A8FF]/35 bg-gradient-to-br ${prof.gradient} shadow-xl transition-all duration-300 group-hover:border-[#9CFF00] group-hover:shadow-[0_0_32px_rgba(0,223,255,0.45)]`}
                >
                  <Icon className="h-14 w-14 sm:h-16 sm:w-16 text-white/95 transition-transform duration-300 group-hover:scale-110" />
                  <span className="absolute top-2.5 right-2.5 rounded bg-[#020609]/80 px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-[#9CFF00] border border-[#00DFFF]/40">
                    {prof.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-sans text-sm sm:text-base font-semibold text-[#A5B7C5] group-hover:text-white transition-colors">
                  {prof.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#A5B7C5]/75 group-hover:text-[#00DFFF] transition-colors">
                  {prof.tagline}
                </p>
              </motion.button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onSkip}
          className="mt-12 inline-flex items-center justify-center rounded border border-[#00A8FF]/50 bg-[#061521]/70 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#00DFFF] hover:border-[#9CFF00] hover:text-[#9CFF00] transition-colors cursor-pointer"
        >
          Enter Main Experience
        </button>
      </div>
    </motion.section>
  );
}
