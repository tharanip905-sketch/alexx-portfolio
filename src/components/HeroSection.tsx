import { motion } from 'framer-motion';
import { Download, Play, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadVerifiedResume } from '../utils/downloadResume';
import { TiltCard } from './TiltCard';

export function HeroSection() {
  const handleExplore = () => {
    document.getElementById('universe')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center pt-24 pb-20 overflow-hidden bg-[#020609]"
    >
      {/* Realistic Black Panther with Neon-Green Eyes Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/black-panther-bg.jpg"
          alt=""
          loading="eager"
          className="h-full w-full object-cover object-center opacity-50 scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020609]/92 via-[#020609]/55 to-[#020609]/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020609]/70 via-transparent to-[#020609]" />
      </div>

      <div className="pointer-events-none absolute inset-0 shadow-grid opacity-30" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-[480px] w-[480px] rounded-full bg-[#00A8FF]/14 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-[#9CFF00]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-[#00A8FF] to-[#9CFF00] font-display text-base text-[#020609]">
                A
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#00DFFF]">
                ALEXFLIX SERIES · {PROFILE.subtitle}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-5xl sm:text-7xl lg:text-[4.8rem] tracking-[0.04em] text-white leading-[0.95] text-alexflix-glow"
            >
              ALEX{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00]">
                ARPUTHANATHAN R
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 font-mono text-xs"
            >
              <span className="font-bold text-[#9CFF00]">GATE 443</span>
              <span className="text-[#00A8FF]">•</span>
              <span className="rounded border border-[#00A8FF]/35 bg-[#061521]/90 px-2.5 py-0.5 text-white">
                Ph.D. Anna University
              </span>
              <span className="rounded border border-[#00A8FF]/35 bg-[#061521]/90 px-2.5 py-0.5 text-white">
                M.E. 79.6%
              </span>
              <span className="rounded border border-[#00A8FF]/35 bg-[#061521]/90 px-2.5 py-0.5 text-[#A5B7C5]">
                3 Yrs Research · 2 Yrs 11 Mos Teaching
              </span>
              <span className="rounded border border-[#9CFF00]/50 bg-[#9CFF00]/12 px-2.5 py-0.5 text-[#9CFF00]">
                Patent 202441011222 A
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-[#A5B7C5] leading-relaxed"
            >
              {PROFILE.shortIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                type="button"
                onClick={handleExplore}
                className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00] px-7 py-3.5 font-sans text-sm font-bold text-[#020609] shadow-[0_0_28px_rgba(0,168,255,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_0_38px_rgba(156,255,0,0.55)] cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                Explore Portfolio
              </button>

              <button
                type="button"
                onClick={downloadVerifiedResume}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#061521]/90 border border-[#9CFF00]/60 px-7 py-3.5 font-sans text-sm font-semibold text-[#9CFF00] backdrop-blur-md transition-all hover:border-[#00DFFF] hover:bg-[#00345B]/70 hover:text-white cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 sm:w-84 lg:w-[375px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-2xl bg-gradient-to-tr from-[#00A8FF]/35 via-[#00DFFF]/25 to-[#9CFF00]/30 blur-2xl"
              />

              <TiltCard className="relative overflow-hidden rounded-xl border border-[#00DFFF]/60 bg-[#061521] shadow-[0_24px_70px_rgba(0,168,255,0.3)] alexflix-glow-border">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src="/images/alex-profile.jpg"
                    alt="Alex Arputhanathan R"
                    loading="eager"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#020609] via-[#020609]/60 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded bg-gradient-to-r from-[#00A8FF] to-[#9CFF00] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#020609]">
                    <Sparkles className="h-3 w-3" />
                    FEATURED PROFILE
                  </div>
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-display text-2xl tracking-wider text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-[#00DFFF]">
                      {PROFILE.cityState}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
