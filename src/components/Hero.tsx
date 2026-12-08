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
import { CONTACT_INFO, FIVERR_URL } from '../data/portfolioData';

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
    <section id="top" className="relative overflow-hidden bg-[#FAF9F6] pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Subtle architectural editorial grid + soft pastel wash */}
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-80" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full opacity-55 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(199,210,254,0.6) 0%, rgba(224,231,255,0.35) 55%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Eyebrow + Headline + Founder Card + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
            <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-700 uppercase">
              WEB DESIGN &amp; DEVELOPMENT • 7-DAY DELIVERY
            </span>
          </div>

          <h1 className="mt-7 text-4xl font-extrabold tracking-[-0.03em] text-[#111113] sm:text-6xl lg:text-[4rem] lg:leading-[1.06]">
            Websites that turn local &amp; growing businesses into{' '}
            <span className="text-indigo-600">market leaders</span>—launched in 7 days.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            I’m <span className="font-semibold text-[#111113]">Manoj S M</span>. I design
            and build fast, mobile-first, conversion-ready websites for showrooms, clinics,
            retailers, and service brands—no bloated agency timelines.
          </p>

          {/* Editorial Founder Studio Card */}
          <div className="mx-auto mt-8 flex max-w-md items-center gap-4 rounded-2xl border border-black/[0.08] bg-white p-2.5 pr-5 text-left shadow-[0_6px_24px_-12px_rgba(17,17,19,0.12)]">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-black/[0.08] bg-[#111113]">
              <img
                src={`${import.meta.env.BASE_URL}images/manoj-founder.jpg`}
                alt="Manoj S M — Web Designer & Developer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-[#111113]">
                  Manoj S M
                </span>
                <span className="rounded-full border border-emerald-600/20 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-800">
                  Direct 1-on-1
                </span>
              </div>
              <p className="mt-0.5 text-xs text-zinc-600">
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
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111113] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-10px_rgba(17,17,19,0.45)] transition-all hover:bg-zinc-800 active:scale-[0.98] sm:w-auto"
            >
              <span>View Live Demos</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-black/[0.12] bg-white px-7 py-3.5 text-sm font-semibold text-[#111113] transition-all hover:border-black/25 hover:bg-zinc-50 active:scale-[0.98] sm:w-auto"
            >
              <span>Order on Fiverr</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-500" />
            </a>
          </div>
        </motion.div>

        {/* Interactive Browser-Frame Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20"
        >
          {/* Control Bar above frame */}
          <div className="mx-auto mb-4 flex max-w-5xl flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-zinc-500">PREVIEW MODE:</span>
              <div className="inline-flex rounded-full border border-black/[0.08] bg-white p-0.5 shadow-2xs">
                {previewTabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`rounded-full px-3.5 py-1 font-mono text-xs transition-colors ${
                      activeTab === idx
                        ? 'bg-[#111113] text-white font-medium'
                        : 'text-zinc-500 hover:text-[#111113]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Speed Score Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1">
                <Zap className="h-3.5 w-3.5 text-emerald-600" />
                <span className="font-mono text-xs font-medium text-emerald-800">
                  99/100 Speed Score
                </span>
              </div>

              {/* Desktop / Mobile Toggle */}
              <div
                role="group"
                aria-label="Toggle device preview"
                className="inline-flex items-center rounded-full border border-black/[0.08] bg-white p-0.5 shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  aria-label="Desktop preview"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                    viewport === 'desktop'
                      ? 'bg-[#111113] text-white font-semibold'
                      : 'text-zinc-500 hover:text-[#111113]'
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
                      ? 'bg-[#111113] text-white font-semibold'
                      : 'text-zinc-500 hover:text-[#111113]'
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
              className={`editorial-surface overflow-hidden rounded-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                viewport === 'mobile' ? 'w-full max-w-[380px]' : 'w-full max-w-5xl'
              }`}
            >
              {/* Browser Chrome */}
              <div className="flex items-center justify-between border-b border-black/[0.07] bg-[#F5F4F0] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                </div>
                <div className="flex items-center gap-2 rounded-md border border-black/[0.06] bg-white px-3 py-1 font-mono text-[11px] text-zinc-600">
                  <ShieldCheck className="h-3 w-3 text-emerald-600" />
                  <span>https://{current.domain}</span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  LIVE
                </div>
              </div>

              {/* Simulated Client Site Body */}
              <div className="bg-white p-5 sm:p-8">
                {/* Mini client header */}
                <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#111113]">
                    {current.brand}
                  </span>
                  <div className="flex items-center gap-2">
                    {viewport === 'desktop' && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-xs text-zinc-500">
                        <MapPin className="h-3 w-3 text-indigo-600" />
                        Directions
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-800">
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
                    <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-indigo-700 uppercase">
                      {current.tag}
                    </span>
                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111113] sm:text-3xl">
                      {current.headline}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {current.sub}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111113] px-4 py-2 text-xs font-semibold text-white">
                        <CalendarCheck className="h-3.5 w-3.5" />
                        {current.cta}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-zinc-700">
                        {current.statLabel}:{' '}
                        <strong className="font-mono text-emerald-700">{current.statValue}</strong>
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
                        className="flex items-center justify-between rounded-xl border border-black/[0.07] bg-[#FAF9F6] px-4 py-3 transition-colors hover:border-black/15"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[#111113]">
                            {item.title}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                            {item.meta}
                          </div>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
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
