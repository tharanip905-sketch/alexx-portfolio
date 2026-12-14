import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadVerifiedResume } from '../utils/downloadResume';

interface ContactSectionProps {
  onOpenModal: () => void;
}

export function ContactSection({ onOpenModal }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onOpenModal();
    }
  };

  const scrollToTop = () => {
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-28 bg-gradient-to-b from-[#020609] via-[#061521]/55 to-[#020609] border-t border-[#00A8FF]/15"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="font-display text-2xl tracking-[0.16em] text-transparent bg-clip-text bg-gradient-to-r from-[#00A8FF] to-[#9CFF00]">
            ALEXFLIX
          </span>

          <h2 className="mt-3 font-display text-5xl sm:text-7xl tracking-[0.06em] text-white leading-none text-alexflix-glow">
            LET&apos;S{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00]">
              CONNECT
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-[#A5B7C5] font-light">
            Open to research collaborations, thermal engineering opportunities, and academic connections.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="alexflix-glass rounded-xl border border-[#00A8FF]/30 p-5 hover:border-[#00DFFF] transition-colors">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00DFFF]">
                Email
              </span>
              <Mail className="h-4 w-4 text-[#00A8FF]" />
            </div>
            <a
              href={PROFILE.mailtoHref}
              className="block text-sm font-semibold text-white hover:text-[#00DFFF] transition-colors break-all"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A5B7C5] hover:text-[#9CFF00] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#9CFF00]" />
                  <span className="text-[#9CFF00]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <div className="alexflix-glass rounded-xl border border-[#9CFF00]/30 p-5 hover:border-[#9CFF00] transition-colors">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CFF00]">
                Phone
              </span>
              <Phone className="h-4 w-4 text-[#9CFF00]" />
            </div>
            <a
              href={PROFILE.telHref}
              className="block text-sm font-semibold text-white hover:text-[#9CFF00] transition-colors"
            >
              {PROFILE.mobile}
            </a>
            <p className="mt-2 font-mono text-[11px] text-[#A5B7C5]">Tap to call directly</p>
          </div>

          <div className="alexflix-glass rounded-xl border border-[#00DFFF]/30 p-5 hover:border-[#00DFFF] transition-colors">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00DFFF]">
                Location
              </span>
              <MapPin className="h-4 w-4 text-[#00DFFF]" />
            </div>
            <p className="text-sm font-semibold text-white">{PROFILE.cityState}</p>
            <p className="mt-2 font-mono text-[11px] text-[#A5B7C5]">
              {PROFILE.addressLine1}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenModal}
            className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00] px-7 py-3.5 font-sans text-sm font-bold text-[#020609] shadow-[0_0_28px_rgba(0,168,255,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_0_38px_rgba(156,255,0,0.55)] cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Contact Me
          </button>

          <button
            type="button"
            onClick={downloadVerifiedResume}
            className="inline-flex items-center gap-2 rounded-lg border border-[#00DFFF]/50 bg-[#061521] px-6 py-3.5 font-sans text-sm font-semibold text-[#00DFFF] hover:border-[#9CFF00] hover:text-[#9CFF00] transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-[#00A8FF]/35 bg-[#061521] px-6 py-3.5 font-sans text-sm font-semibold text-[#A5B7C5] hover:border-white hover:text-white transition-colors cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
            Back to Top
          </button>
        </div>

        <footer className="mt-16 border-t border-[#00A8FF]/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#A5B7C5]/75">
          <span>ALEXFLIX · {PROFILE.fullName}</span>
          <span>DOB {PROFILE.dob} · {PROFILE.languages.join(' / ')} · {PROFILE.nationality}</span>
        </footer>
      </div>
    </section>
  );
}
