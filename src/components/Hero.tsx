import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { CONTACT_INFO, FIVERR_URL } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticWrapper';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 48]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-[#FBF9F5] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle architectural grid & warm champagne glow */}
      <div className="pointer-events-none absolute inset-0 bg-luxury-grid opacity-80" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[520px] rounded-full opacity-55 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(234,227,213,0.95) 0%, rgba(243,239,230,0.4) 55%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#8C6D46]" />
              <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#3A3936] uppercase">
                WEB DESIGN &amp; DEVELOPMENT • 7-DAY DELIVERY
              </span>
            </div>

            <h1 className="font-editorial mt-7 text-5xl font-semibold leading-[1.03] text-[#121211] sm:text-6xl lg:text-[4.5rem]">
              Websites that turn local &amp; growing businesses into{' '}
              <span className="italic font-normal text-[#8C6D46]">market leaders</span>
              —launched in 7 days.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#3A3936] sm:text-lg">
              I’m <strong className="font-semibold text-[#121211]">Manoj S M</strong>. I
              design and engineer fast, mobile-first, conversion-ready websites for
              showrooms, clinics, retailers, and service brands—with zero agency bloat.
            </p>

            {/* Primary & Contact CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <MagneticWrapper>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#121211] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(18,18,17,0.45)] transition-all hover:bg-[#2A2927] active:scale-[0.98]"
                >
                  <span>Explore Signature Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/[0.12] bg-white px-7 py-4 text-sm font-semibold text-[#121211] transition-all hover:border-[#8C6D46]/50 hover:bg-[#F3EFE6] active:scale-[0.98]"
                >
                  <span>Order on Fiverr</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8C6D46]" />
                </a>
              </MagneticWrapper>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1E5E44]/25 bg-[#1E5E44]/[0.06] px-5 py-4 text-sm font-semibold text-[#1E5E44] transition-colors hover:bg-[#1E5E44]/12"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Subtle Positioning Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-black/[0.08] pt-6 font-mono text-[11px] text-[#6E6B64]">
              <span>99/100 LIGHTHOUSE SPEED</span>
              <span className="hidden sm:inline text-black/20">/</span>
              <span>WHATSAPP &amp; MAPS INTEGRATED</span>
              <span className="hidden sm:inline text-black/20">/</span>
              <span>{CONTACT_INFO.availability.toUpperCase()}</span>
            </div>
          </motion.div>

          {/* Right Immersive Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: portraitY }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              {/* Champagne Architectural Mat Frame */}
              <div className="champagne-panel rounded-3xl p-3.5 sm:p-4 shadow-[0_30px_70px_-28px_rgba(18,18,17,0.22)]">
                <div className="relative overflow-hidden rounded-2xl bg-[#121211]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/manoj-founder.jpg`}
                    alt="Manoj S M — Lead Web Designer & Full-Stack Developer"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121211] via-[#121211]/70 to-transparent" />

                  <div className="absolute inset-x-0 bottom-4 flex items-end justify-between px-5">
                    <div>
                      <div className="font-serif text-2xl font-semibold text-white">
                        Manoj S M
                      </div>
                      <div className="font-mono text-[11px] text-[#EAE3D5]">
                        7-Day Digital Studio
                      </div>
                    </div>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                      Direct 1-on-1
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Editorial Metric Pill */}
              <div className="luxury-panel absolute -bottom-5 -left-3 hidden rounded-2xl px-4 py-3 sm:block">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#6E6B64]">
                  Concept to Launch
                </div>
                <div className="font-serif text-2xl font-semibold text-[#121211]">
                  7 Days Avg.
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Elegant Scroll Indicator */}
        <div className="mt-16 flex justify-center lg:mt-20">
          <a
            href="#spotlight"
            aria-label="Scroll to Project Spotlight"
            className="group inline-flex flex-col items-center gap-2 text-[#6E6B64] transition-colors hover:text-[#121211]"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
              Scroll to Explore
            </span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.1] bg-white transition-colors group-hover:border-[#8C6D46]"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
