import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Mail, Phone, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('Research Collaboration / Engineering Inquiry');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `${message}\n\n— ${name || 'ALEXFLIX Visitor'}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020609]/88 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-xl border border-[#00DFFF]/50 bg-[#061521] p-6 sm:p-8 shadow-[0_0_55px_rgba(0,168,255,0.32)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#00A8FF]/45 bg-[#020609]/80 text-[#A5B7C5] hover:border-[#9CFF00] hover:text-[#9CFF00] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9CFF00]">
              ALEXFLIX · Direct Contact
            </span>
            <h3 className="mt-1 font-display text-4xl tracking-wider text-white">
              CONTACT ALEX
            </h3>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs text-[#A5B7C5]">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#00A8FF]/45 bg-[#020609] px-3 py-1.5 hover:border-[#9CFF00] text-white cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5 text-[#00A8FF]" />
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#9CFF00]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#A5B7C5]" />
                )}
              </button>

              <a
                href={PROFILE.telHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9CFF00]/45 bg-[#020609] px-3 py-1.5 text-white hover:border-[#9CFF00]"
              >
                <Phone className="h-3.5 w-3.5 text-[#9CFF00]" />
                <span>{PROFILE.mobile}</span>
              </a>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#00DFFF] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter / Professor / Collaborator"
                  className="w-full rounded border border-[#00A8FF]/35 bg-[#020609] px-3.5 py-2.5 text-sm text-white placeholder-[#A5B7C5]/55 focus:border-[#9CFF00] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#00DFFF] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded border border-[#00A8FF]/35 bg-[#020609] px-3.5 py-2.5 text-sm text-white focus:border-[#9CFF00] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#00DFFF] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded border border-[#00A8FF]/35 bg-[#020609] px-3.5 py-2.5 text-sm text-white placeholder-[#A5B7C5]/55 focus:border-[#9CFF00] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#00A8FF] via-[#00DFFF] to-[#9CFF00] px-5 py-3 font-sans text-sm font-bold text-[#020609] shadow-[0_0_24px_rgba(0,168,255,0.4)] hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Open in Email Client
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
