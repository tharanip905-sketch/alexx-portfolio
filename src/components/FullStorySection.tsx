import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Factory, GraduationCap, Microscope } from 'lucide-react';
import { FULL_STORY_TIMELINE } from '../data/portfolioData';

const kindIcons = {
  education: GraduationCap,
  research: Microscope,
  teaching: Briefcase,
  industrial: Factory,
};

type StoryFilter = 'all' | 'education' | 'research' | 'teaching';

export function FullStorySection() {
  const [filter, setFilter] = useState<StoryFilter>('all');

  const filtered = FULL_STORY_TIMELINE.filter((item) => {
    if (filter === 'all') return true;
    return item.kind === filter;
  });

  return (
    <section
      id="story"
      className="relative py-20 md:py-24 bg-[#020609] border-t border-[#00A8FF]/15"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9CFF00]">
              Season 1 · Academic &amp; Career Chronology
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-5xl tracking-[0.05em] text-white">
              THE FULL STORY
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', 'All Chapters'],
                ['education', 'Degrees'],
                ['research', 'Research'],
                ['teaching', 'Teaching'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  filter === key
                    ? 'bg-gradient-to-r from-[#00A8FF] to-[#9CFF00] text-[#020609] font-bold shadow-[0_0_20px_rgba(0,223,255,0.4)]'
                    : 'border border-[#00A8FF]/35 bg-[#061521] text-[#A5B7C5] hover:border-[#00DFFF] hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative pl-8 sm:pl-12">
          <div className="absolute left-[13px] sm:left-[17px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#00A8FF] via-[#00DFFF] to-[#9CFF00]" />

          <div className="space-y-6">
            {filtered.map((item, idx) => {
              const Icon = kindIcons[item.kind];
              return (
                <motion.div
                  key={`${item.phase}-${item.title}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="relative group"
                >
                  <span className="absolute -left-8 sm:-left-12 top-6 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#00DFFF]/80 bg-[#020609] text-[#00DFFF] shadow-[0_0_18px_rgba(0,168,255,0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#9CFF00] group-hover:text-[#9CFF00]">
                    <Icon className="h-4 w-4" />
                  </span>

                  <div className="alexflix-glass rounded-xl border border-[#00A8FF]/25 p-5 sm:p-6 transition-all duration-300 group-hover:border-[#9CFF00]/75">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="rounded bg-[#00345B]/55 border border-[#00A8FF]/45 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#00DFFF]">
                        {item.phase}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#9CFF00]">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl tracking-wide text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-white/90">{item.organization}</p>
                    <p className="mt-2.5 text-sm text-[#A5B7C5] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
