import { motion } from 'framer-motion';
import { TOP_MOMENTS } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function TopMomentsSection() {
  return (
    <section
      id="top-moments"
      className="relative py-20 md:py-24 bg-gradient-to-b from-[#020609] via-[#061521]/55 to-[#020609] border-t border-[#00A8FF]/15 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#00DFFF]">
            Top 5 Milestones in Career
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-5xl tracking-[0.05em] text-white">
            TOP MOMENTS
          </h2>
        </motion.div>

        <div className="flex gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory">
          {TOP_MOMENTS.map((moment, idx) => (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="snap-start shrink-0 w-[280px] sm:w-[300px]"
            >
              <TiltCard className="group relative h-full overflow-hidden rounded-xl border border-[#00A8FF]/30 bg-[#061521]/90 p-6 transition-all duration-300 hover:border-[#9CFF00] hover:shadow-[0_16px_42px_rgba(0,168,255,0.24)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -right-2 -top-4 font-display text-[6.5rem] leading-none text-[#00A8FF]/[0.08] group-hover:text-[#9CFF00]/20 transition-colors"
                >
                  {moment.rank}
                </span>

                <span className="inline-block rounded bg-[#9CFF00]/12 border border-[#9CFF00]/45 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9CFF00]">
                  {moment.category}
                </span>

                <h3 className="mt-4 font-display text-2xl tracking-wide text-white">
                  {moment.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-[#00DFFF]">
                  {moment.metric}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-[#A5B7C5] leading-relaxed">
                  {moment.detail}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
