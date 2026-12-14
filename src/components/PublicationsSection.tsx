import { useRef } from 'react';
import { motion } from 'framer-motion';
import { BookMarked, ChevronLeft, ChevronRight, FileWarning } from 'lucide-react';
import { PUBLICATIONS_PLACEHOLDER } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function PublicationsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollRow = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section
      id="publications"
      className="relative py-20 md:py-24 bg-gradient-to-b from-[#020609] via-[#061521]/55 to-[#020609] border-t border-[#00A8FF]/15"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#00DFFF]">
              Streaming Scholarly Catalog
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-5xl tracking-[0.05em] text-white">
              MY RESEARCH LIBRARY
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label="Scroll publications left"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#00A8FF]/45 bg-[#061521] text-[#00DFFF] hover:border-[#9CFF00] hover:bg-[#9CFF00] hover:text-[#020609] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label="Scroll publications right"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#00A8FF]/45 bg-[#061521] text-[#00DFFF] hover:border-[#9CFF00] hover:bg-[#9CFF00] hover:text-[#020609] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#00A8FF]/35 bg-[#061521]/90 p-4 text-xs sm:text-sm text-[#A5B7C5]">
          <FileWarning className="h-5 w-5 shrink-0 text-[#9CFF00] mt-0.5" />
          <p className="leading-relaxed">
            Four journal publication episodes are confirmed in <code className="font-mono text-[#00DFFF]">ALEX RESUME.pdf</code>. To avoid inventing titles or years, these slots hold verbatim placeholders until Pages 2–3 of the PDF are attached.
          </p>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
        >
          {PUBLICATIONS_PLACEHOLDER.map((pub, idx) => (
            <motion.div
              key={pub.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="snap-start shrink-0 w-[300px] sm:w-[340px]"
            >
              <TiltCard className="alexflix-glass h-full rounded-xl border border-[#00A8FF]/25 p-6 transition-all duration-300 hover:border-[#9CFF00] hover:shadow-[0_14px_40px_rgba(0,168,255,0.22)]">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#00345B]/60 border border-[#00DFFF]/45 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#00DFFF]">
                    <BookMarked className="h-3.5 w-3.5" />
                    {pub.index}
                  </span>
                  <span className="rounded-full border border-[#9CFF00]/50 bg-[#9CFF00]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#9CFF00]">
                    {pub.year}
                  </span>
                </div>

                <h3 className="font-display text-xl tracking-wide text-white leading-snug">
                  {pub.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-[#00A8FF]">{pub.journal}</p>
                <p className="mt-2 text-xs text-[#A5B7C5]">{pub.authors}</p>
                <p className="mt-3 text-xs text-white/80 leading-relaxed">{pub.summary}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
