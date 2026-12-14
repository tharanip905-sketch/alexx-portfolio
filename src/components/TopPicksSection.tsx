import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Terminal } from 'lucide-react';
import {
  AREAS_OF_INTEREST,
  PROFESSIONAL_DEVELOPMENT,
  PROFILE,
  TOP_PICKS,
} from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function TopPicksSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top-picks"
      className="relative py-20 md:py-24 bg-gradient-to-b from-[#020609] via-[#061521]/55 to-[#020609] border-t border-[#00A8FF]/15"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-14">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9CFF00]">
              Curated Highlights for Recruiters &amp; Collaborators
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-5xl tracking-[0.05em] text-white">
              MY TOP PICKS
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TOP_PICKS.map((pick, idx) => (
              <motion.div
                key={pick.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <TiltCard
                  onClick={() => scrollTo(pick.targetSection)}
                  className="group alexflix-glass h-full rounded-xl border border-[#00A8FF]/25 p-6 cursor-pointer transition-all duration-300 hover:border-[#9CFF00] hover:shadow-[0_16px_42px_rgba(0,168,255,0.22)]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded bg-gradient-to-r from-[#00A8FF] to-[#9CFF00] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#020609]">
                      <Sparkles className="h-3 w-3" />
                      {pick.badge}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A5B7C5] group-hover:text-[#9CFF00] transition-colors" />
                  </div>

                  <h3 className="font-display text-2xl tracking-wide text-white leading-snug">
                    {pick.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-[#00DFFF]">{pick.subtitle}</p>
                  <p className="mt-3 text-sm text-[#A5B7C5] leading-relaxed">{pick.description}</p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interests, Career Objective, Workshops & Personal Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 alexflix-glass rounded-xl border border-[#00A8FF]/25 p-6 space-y-6">
            <div>
              <div className="mb-4 flex items-center gap-2 text-[#00DFFF]">
                <Terminal className="h-4 w-4 text-[#9CFF00]" />
                <span className="font-mono text-xs uppercase tracking-[0.2em]">
                  Areas of Interest &amp; Tools
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {AREAS_OF_INTEREST.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#00A8FF]/35 bg-[#020609] px-3.5 py-1.5 font-mono text-xs text-[#9CFF00] hover:border-[#9CFF00] transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-[#00A8FF]/20 pt-5 text-xs text-[#A5B7C5] leading-relaxed">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#00DFFF] mb-1.5">
                Career Objective
              </p>
              <p className="text-white/90">&ldquo;{PROFILE.careerObjective}&rdquo;</p>
            </div>

            <div className="border-t border-[#00A8FF]/20 pt-4 font-mono text-[11px] text-[#A5B7C5] space-y-1">
              <p>
                DOB: <span className="text-white">{PROFILE.dob}</span> · Gender:{' '}
                <span className="text-white">{PROFILE.gender}</span> · Nationality:{' '}
                <span className="text-white">{PROFILE.nationality}</span>
              </p>
              <p>
                Address: <span className="text-white">{PROFILE.fatherName}, {PROFILE.addressLine1}, {PROFILE.addressLine2}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROFESSIONAL_DEVELOPMENT.map((dev) => (
              <div
                key={dev.title}
                className="alexflix-glass rounded-xl border border-[#00A8FF]/25 p-5 hover:border-[#9CFF00]/75 transition-colors"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#9CFF00]">
                  {dev.category}
                </span>
                <h4 className="mt-1.5 font-display text-xl tracking-wide text-white">
                  {dev.title}
                </h4>
                <p className="mt-1 font-mono text-[11px] text-[#00DFFF]">{dev.organization}</p>
                <p className="mt-2 text-xs text-[#A5B7C5] leading-relaxed">{dev.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
