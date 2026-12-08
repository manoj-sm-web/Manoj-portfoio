import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, FIVERR_URL } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="relative border-t border-black/[0.06] bg-[#FAF9F6] pt-20 pb-12 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Conversion Footer Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="editorial-surface relative overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16"
        >
          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50 px-3.5 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                <span className="font-mono text-[11px] font-medium text-emerald-800">
                  FIVERR MILESTONE PROTECTED
                </span>
              </div>

              <h2 className="mt-6 text-3xl font-bold tracking-[-0.025em] text-[#111113] sm:text-5xl">
                Ready to launch your website this week?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-600 lg:mx-0">
                View my packages, verified reviews, and secure milestone ordering directly
                through my Fiverr profile.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#111113] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-10px_rgba(17,17,19,0.45)] transition-all hover:bg-zinc-800 active:scale-[0.98]"
                >
                  <span>Hire Me on Fiverr</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-50 px-6 py-3.5 text-sm font-semibold text-emerald-800 transition-all hover:bg-emerald-100 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp: {CONTACT_INFO.whatsapp}</span>
                </a>
              </div>

              {/* Direct Contact & Availability */}
              <div className="mt-6 flex flex-col items-center gap-2.5 text-xs text-zinc-600 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[#111113] transition-colors hover:text-indigo-600"
                >
                  <Mail className="h-3.5 w-3.5 text-indigo-600" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <span className="hidden text-zinc-400 sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-zinc-600">
                  <Clock className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{CONTACT_INFO.availability}</span>
                </span>
              </div>
            </div>

            {/* Half-Body Studio Portrait in Architectural Frame */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="relative w-64 overflow-hidden rounded-2xl border border-black/[0.1] bg-[#111113] shadow-[0_20px_50px_-18px_rgba(17,17,19,0.28)] sm:w-72">
                <img
                  src={`${import.meta.env.BASE_URL}images/manoj-studio.jpg`}
                  alt="Manoj S M — Studio Portrait"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111113] via-[#111113]/75 to-transparent" />
                <div className="absolute inset-x-0 bottom-3.5 px-4 text-center">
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
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/[0.06] pt-8 text-xs text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="font-mono font-semibold text-[#111113]">MSM</span>
            <span>© {new Date().getFullYear()} Manoj S M. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6 font-mono text-[11px]">
            <a href="#work" className="transition-colors hover:text-[#111113]">
              Work
            </a>
            <a href="#process" className="transition-colors hover:text-[#111113]">
              Process
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#111113]">
              Pricing
            </a>
            <a href="#faq" className="transition-colors hover:text-[#111113]">
              FAQ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
