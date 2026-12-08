import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticWrapper';

export function ContactExperience() {
  return (
    <footer id="contact" className="relative border-t border-black/[0.08] bg-[#FBF9F5] pt-20 pb-12 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Luxury Conversion Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="luxury-panel relative overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16"
        >
          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1E5E44]/20 bg-[#1E5E44]/[0.06] px-3.5 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#1E5E44]" />
                <span className="font-mono text-[11px] font-medium text-[#1E5E44]">
                  DIRECT 1-ON-1 • ZERO AGENCY BLOAT
                </span>
              </div>

              <h2 className="font-editorial mt-6 text-4xl font-semibold leading-[1.06] text-[#121211] sm:text-5xl lg:text-6xl">
                Ready to launch your website{' '}
                <span className="italic font-normal text-[#8C6D46]">this week</span>?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#3A3936] lg:mx-0">
                Message me directly on WhatsApp or email to lock in your 7-day build
                sprint—no middlemen, no retainers, and full code ownership at launch.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <MagneticWrapper>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#121211] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_25px_-10px_rgba(18,18,17,0.45)] transition-all hover:bg-[#2A2927] active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-300" />
                    <span>WhatsApp: {CONTACT_INFO.whatsapp}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-black/[0.12] bg-white px-6 py-4 text-sm font-semibold text-[#121211] transition-all hover:border-[#8C6D46]/50 hover:bg-[#F3EFE6] active:scale-[0.98]"
                  >
                    <Mail className="h-4 w-4 text-[#8C6D46]" />
                    <span>Email Manoj</span>
                  </a>
                </MagneticWrapper>
              </div>

              {/* Direct Contact & Availability */}
              <div className="mt-7 flex flex-col items-center gap-3 border-t border-black/[0.08] pt-6 text-xs text-[#3A3936] sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[#121211] transition-colors hover:text-[#8C6D46]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#8C6D46]" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <span className="hidden text-black/20 sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[#6E6B64]">
                  <Clock className="h-3.5 w-3.5 text-[#1E5E44]" />
                  <span>{CONTACT_INFO.availability}</span>
                </span>
              </div>
            </div>

            {/* Half-Body Studio Portrait in Champagne Frame */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="champagne-panel w-64 rounded-3xl p-3 sm:w-72 shadow-[0_24px_60px_-24px_rgba(18,18,17,0.22)]">
                <div className="relative overflow-hidden rounded-2xl bg-[#121211]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/manoj-studio.jpg`}
                    alt="Manoj S M — Studio Portrait"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121211] via-[#121211]/75 to-transparent" />
                  <div className="absolute inset-x-0 bottom-3.5 px-4 text-center">
                    <div className="font-serif text-xl font-semibold text-white">Manoj S M</div>
                    <div className="font-mono text-[10px] text-[#EAE3D5]">
                      7-Day Website Specialist
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Minimal Editorial Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/[0.08] pt-8 text-xs text-[#6E6B64] sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="font-serif font-semibold text-[#121211]">MSM</span>
            <span>© {new Date().getFullYear()} Manoj S M. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-[11px]">
            <a href="#spotlight" className="transition-colors hover:text-[#121211]">
              Spotlight
            </a>
            <a href="#work" className="transition-colors hover:text-[#121211]">
              Work
            </a>
            <a href="#philosophy" className="transition-colors hover:text-[#121211]">
              Philosophy
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#121211]">
              Pricing
            </a>
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#121211]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
