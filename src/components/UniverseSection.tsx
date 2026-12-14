import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Cpu,
  FileBadge,
  GraduationCap,
  Microscope,
} from 'lucide-react';
import { UNIVERSE_TILES } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const universeIcons: Record<string, typeof GraduationCap> = {
  education: GraduationCap,
  research: Microscope,
  teaching: Briefcase,
  publications: BookOpen,
  patents: Cpu,
  achievements: Award,
  certifications: FileBadge,
};

export function UniverseSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="universe"
      className="relative py-20 md:py-24 bg-[#020609] border-t border-[#00A8FF]/15"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9CFF00]">
              Browse Categories
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-5xl tracking-[0.05em] text-white">
              MY PROFESSIONAL UNIVERSE
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A5B7C5]">
            Select any tile to jump directly to its collection
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {UNIVERSE_TILES.map((tile, idx) => {
            const Icon = universeIcons[tile.id] ?? GraduationCap;
            return (
              <motion.div
                key={tile.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <TiltCard
                  onClick={() => scrollTo(tile.targetSection)}
                  className="group alexflix-glass h-full rounded-xl border border-[#00A8FF]/25 p-5 cursor-pointer transition-all duration-300 hover:border-[#9CFF00]/80 hover:shadow-[0_14px_36px_rgba(0,168,255,0.22)]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00345B]/60 border border-[#00DFFF]/45 text-[#00DFFF] group-hover:bg-[#9CFF00] group-hover:text-[#020609] group-hover:border-[#9CFF00] transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#A5B7C5] group-hover:text-[#9CFF00] transition-colors" />
                  </div>

                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#9CFF00]">
                    {tile.count}
                  </p>
                  <h3 className="mt-1 font-display text-2xl tracking-wide text-white">
                    {tile.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#A5B7C5] leading-relaxed">{tile.subtitle}</p>
                  <p className="mt-3 font-mono text-[11px] text-[#00DFFF]">{tile.highlight}</p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
