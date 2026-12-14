import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Cpu, X } from 'lucide-react';
import { RESEARCH_PROJECTS, type ResearchProject } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { TiltCard } from './TiltCard';

export function ResearchSection() {
  const [selected, setSelected] = useState<ResearchProject | null>(null);

  return (
    <section
      id="projects"
      className="relative py-20 md:py-24 bg-[#020609] border-t border-[#00A8FF]/15"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9CFF00]">
            Original Engineering Works
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-5xl tracking-[0.05em] text-white">
            PROJECT COLLECTION
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RESEARCH_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <TiltCard
                onClick={() => setSelected(project)}
                className="group relative overflow-hidden rounded-xl border border-[#00A8FF]/30 bg-[#061521]/90 cursor-pointer transition-all duration-300 hover:border-[#9CFF00] hover:shadow-[0_20px_50px_rgba(0,168,255,0.24)]"
              >
                <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                  <ProjectVisual type={project.visualType} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061521] via-[#020609]/45 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded bg-[#020609]/85 border border-[#00DFFF]/50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9CFF00]">
                      <Cpu className="h-3 w-3 text-[#00DFFF]" />
                      {project.category}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#00A8FF]/50 bg-[#020609]/80 text-[#00DFFF] transition-all group-hover:border-[#9CFF00] group-hover:bg-[#9CFF00] group-hover:text-[#020609]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="relative p-6 -mt-5">
                  <p className="font-mono text-[11px] text-[#00DFFF] mb-1">
                    {project.domain}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-white leading-none group-hover:text-[#9CFF00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#A5B7C5] leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#00A8FF]/30 bg-[#020609] px-2.5 py-1 font-mono text-[11px] text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#020609]/88 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-[#00DFFF]/55 bg-[#061521] shadow-[0_0_55px_rgba(0,168,255,0.32)]"
            >
              <div className="relative h-56 w-full">
                <ProjectVisual type={selected.visualType} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061521] via-[#061521]/45 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#00A8FF]/50 bg-[#020609]/80 text-white hover:border-[#9CFF00] hover:text-[#9CFF00] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="absolute bottom-4 left-6 rounded bg-[#020609]/90 border border-[#9CFF00]/55 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#9CFF00]">
                  {selected.category}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs text-[#00DFFF]">{selected.domain}</p>
                <h3 className="mt-2 font-display text-3xl text-white leading-tight">
                  {selected.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#A5B7C5] leading-relaxed">
                  {selected.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#00A8FF]/35 bg-[#020609] px-3 py-1.5 font-mono text-xs text-[#00DFFF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
