import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, FIVERR_URL } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] pt-20 pb-12 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Conversion Footer Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          className="glass-card relative overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16"
        >
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[540px] -translate-x-1/2 rounded-full opacity-30 blur-[100px]"
            style={{
              background:
                'radial-gradient(circle, rgba(99,102,241,0.5) 0%, rgba(16,185,129,0.25) 60%, transparent 80%)',
            }}
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span className="font-mono text-[11px] font-medium text-emerald-300">
                  FIVERR MILESTONE PROTECTED
                </span>
              </div>

              <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Ready to launch your website this week?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-400 lg:mx-0">
                View my packages, verified reviews, and secure milestone ordering directly
                through my Fiverr profile.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_35px_-5px_rgba(255,255,255,0.35)] transition-all hover:bg-zinc-200 active:scale-[0.98]"
                >
                  <span>Hire Me on Fiverr</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-6 py-3.5 text-sm font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp: {CONTACT_INFO.whatsapp}</span>
                </a>
              </div>

              {/* Direct Contact & Availability */}
              <div className="mt-6 flex flex-col items-center gap-2.5 text-xs text-zinc-400 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-zinc-300 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <span className="hidden text-zinc-600 sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{CONTACT_INFO.availability}</span>
                </span>
              </div>
            </div>

            {/* Half-Body Studio Portrait with Obsidian Cutout Fade */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="relative w-64 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#09090B] shadow-2xl sm:w-72">
                <img
                  src={`${import.meta.env.BASE_URL}images/manoj-studio.jpg`}
                  alt="Manoj S M — Studio Portrait"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09090B] via-[#09090B]/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-3 px-4 text-center">
                  <div className="text-sm font-bold text-white">Manoj S M</div>
                  <div className="font-mono text-[10px] text-emerald-300">
                    7-Day Website Specialist
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Minimal Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="font-mono font-semibold text-zinc-300">MSM</span>
            <span>© {new Date().getFullYear()} Manoj S M. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6 font-mono text-[11px]">
            <a href="#work" className="transition-colors hover:text-zinc-300">
              Work
            </a>
            <a href="#process" className="transition-colors hover:text-zinc-300">
              Process
            </a>
            <a href="#pricing" className="transition-colors hover:text-zinc-300">
              Pricing
            </a>
            <a href="#faq" className="transition-colors hover:text-zinc-300">
              FAQ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
