import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Smartphone,
  Zap,
  MapPin,
  MessageCircle,
  CalendarCheck,
  ShieldCheck,
} from 'lucide-react';
import { FIVERR_URL, CONTACT_INFO } from '../data/portfolioData';

const previewTabs = [
  {
    id: 'showroom',
    label: 'Showroom',
    brand: 'AURUM & CRAFT',
    domain: 'aurumandcraft.com',
    tag: '22K Bridal Atelier',
    headline: 'Heirloom Gold & Certified Solitaires',
    sub: 'Private viewing suites & instant WhatsApp appraisal.',
    cta: 'Book Private Viewing',
    statLabel: 'Bookings',
    statValue: '+42%',
    cards: [
      { title: 'Maharani Jadau Set', meta: '22K Hallmarked • Ready to View' },
      { title: '1.8ct VVS1 Solitaire', meta: 'GIA Certified • Platinum 950' },
      { title: 'Heritage Bridal Haar', meta: 'Custom Sizing • 7-Day Craft' },
    ],
  },
  {
    id: 'clinic',
    label: 'Clinic',
    brand: 'LUMINA CLINIC',
    domain: 'luminaclinic.org',
    tag: 'Dental & ENT Specialists',
    headline: 'Precision Care, Same-Week Appointments',
    sub: 'Digital 3D diagnostics, transparent care plans & one-tap directions.',
    cta: 'Book Appointment',
    statLabel: 'Patient Trust',
    statValue: '4.9 ★',
    cards: [
      { title: 'Digital Smile Design', meta: '2 Visits • Painless 3D Scan' },
      { title: 'Microscopic Root Canal', meta: 'Single-Sitting Protocol' },
      { title: 'Pediatric & Adult ENT', meta: 'Board-Certified Specialists' },
    ],
  },
];

export function Hero() {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState(0);
  const current = previewTabs[activeTab];

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background ambient radial + subtle grid */}
      <div className="pointer-events-none absolute inset-0 bg-obsidian-grid opacity-70" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.55) 0%, rgba(16,185,129,0.2) 50%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Eyebrow + Headline + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-300 uppercase">
              WEB DESIGN &amp; DEVELOPMENT • 7-DAY DELIVERY
            </span>
          </div>

          <h1 className="mt-7 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.06]">
            Websites that turn local &amp; growing businesses into{' '}
            <span className="bg-gradient-to-r from-white via-indigo-200 to-emerald-200 bg-clip-text text-transparent">
              market leaders
            </span>
            —launched in 7 days.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            I’m <span className="font-semibold text-zinc-100">Manoj S M</span>. I design
            and build fast, mobile-first, conversion-ready websites for showrooms, clinics,
            retailers, and service brands—no bloated agency timelines.
          </p>

          {/* Founder Half-Body Studio Card */}
          <div className="mx-auto mt-8 flex max-w-md items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-2.5 pr-5 text-left backdrop-blur-md">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/[0.1] bg-[#09090B]">
              <img
                src={`${import.meta.env.BASE_URL}images/manoj-founder.jpg`}
                alt="Manoj S M — Web Designer & Developer"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#09090B]/90 to-transparent" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-white">
                  Manoj S M
                </span>
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  Direct 1-on-1
                </span>
              </div>
              <p className="mt-0.5 text-xs text-zinc-400">
                Web Designer &amp; Full-Stack Developer
              </p>
              <p className="mt-1 font-mono text-[10px] text-zinc-500">
                {CONTACT_INFO.availability}
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href="#work"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)] transition-all hover:bg-zinc-200 active:scale-[0.98] sm:w-auto"
            >
              <span>View Live Demos</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-all hover:border-white/25 hover:bg-white/[0.08] active:scale-[0.98] sm:w-auto"
            >
              <span>Order on Fiverr</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>
          </div>
        </motion.div>

        {/* Interactive Browser-Frame Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
          className="mt-16 sm:mt-20"
        >
          {/* Control Bar above frame */}
          <div className="mx-auto mb-4 flex max-w-5xl flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-zinc-500">PREVIEW MODE:</span>
              <div className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.03] p-0.5">
                {previewTabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                      activeTab === idx
                        ? 'bg-white/10 text-white'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Speed Score Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1">
                <Zap className="h-3.5 w-3.5 text-emerald-400" />
                <span className="font-mono text-xs font-medium text-emerald-300">
                  99/100 Speed Score
                </span>
              </div>

              {/* Desktop / Mobile Toggle */}
              <div
                role="group"
                aria-label="Toggle device preview"
                className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  aria-label="Desktop preview"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                    viewport === 'desktop'
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  aria-label="Mobile preview"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                    viewport === 'mobile'
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Mobile</span>
                </button>
              </div>
            </div>
          </div>

          {/* Browser Frame Container */}
          <div className="flex justify-center">
            <div
              className={`glass-card overflow-hidden rounded-2xl shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                viewport === 'mobile' ? 'w-full max-w-[380px]' : 'w-full max-w-5xl'
              }`}
            >
              {/* Browser Chrome */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                </div>
                <div className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-black/40 px-3 py-1 font-mono text-[11px] text-zinc-400">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" />
                  <span>https://{current.domain}</span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  LIVE
                </div>
              </div>

              {/* Simulated Client Site Body */}
              <div className="bg-gradient-to-b from-[#0E0E13] to-[#09090B] p-5 sm:p-8">
                {/* Mini client header */}
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-zinc-200">
                    {current.brand}
                  </span>
                  <div className="flex items-center gap-2">
                    {viewport === 'desktop' && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-xs text-zinc-400">
                        <MapPin className="h-3 w-3 text-indigo-400" />
                        Directions
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 px-3 py-1 text-[11px] font-medium text-emerald-300">
                      <MessageCircle className="h-3 w-3" />
                      WhatsApp
                    </span>
                  </div>
                </div>

                {/* Mini client hero */}
                <div
                  className={`mt-6 grid gap-6 ${
                    viewport === 'desktop' ? 'md:grid-cols-12 md:items-center' : 'grid-cols-1'
                  }`}
                >
                  <div className={viewport === 'desktop' ? 'md:col-span-7' : ''}>
                    <span className="inline-block rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-indigo-300 uppercase">
                      {current.tag}
                    </span>
                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {current.headline}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {current.sub}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950">
                        <CalendarCheck className="h-3.5 w-3.5" />
                        {current.cta}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-300">
                        {current.statLabel}:{' '}
                        <strong className="text-emerald-400 font-mono">{current.statValue}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Mini feature cards */}
                  <div
                    className={`space-y-2.5 ${
                      viewport === 'desktop' ? 'md:col-span-5' : ''
                    }`}
                  >
                    {current.cards.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 transition-colors hover:border-white/15"
                      >
                        <div>
                          <div className="text-xs font-semibold text-zinc-100">
                            {item.title}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                            {item.meta}
                          </div>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
