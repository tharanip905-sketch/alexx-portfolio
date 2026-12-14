import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 950);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020609] px-6 cursor-pointer overflow-hidden"
        >
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#00A8FF]/20 blur-[130px]" />
          <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-[#9CFF00]/12 blur-[120px] translate-x-10 translate-y-10" />

          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: [0.95, 1.05, 1], opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <svg viewBox="0 0 120 34" className="mb-3 h-7 w-24 green-eye-glow" aria-hidden="true">
              <path d="M10 14 Q28 8 44 20 Q28 24 10 14 Z" fill="#9CFF00" />
              <path d="M110 14 Q92 8 76 20 Q92 24 110 14 Z" fill="#9CFF00" />
            </svg>

            <p className="font-display text-5xl sm:text-7xl tracking-[0.14em] text-transparent bg-clip-text bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00] drop-shadow-[0_0_28px_rgba(0,168,255,0.45)]">
              ALEXFLIX
            </p>
            <p className="mt-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.34em] text-[#A5B7C5]">
              THE PROFESSIONAL EXPERIENCE
            </p>

            <div className="mt-6 h-[2px] w-52 overflow-hidden rounded-full bg-[#061521]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
