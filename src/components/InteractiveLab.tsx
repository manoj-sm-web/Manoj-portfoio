import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarCheck,
  MapPin,
  MessageCircle,
  Monitor,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';

const labPresets = [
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

export function InteractiveLab() {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState(0);
  const current = labPresets[activeTab];

  return (
    <section id="lab" className="relative border-t border-black/[0.08] bg-[#F3EFE6]/65 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#8C6D46] uppercase">
              Interactive Lab • Live Viewport Sandbox
            </span>
            <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#121211] sm:text-5xl">
              Test responsive precision in real time.
            </h2>
            <p className="mt-3 text-base text-[#3A3936]">
              Switch between Desktop and Mobile viewports or toggle industry layouts
              to inspect how every build adapts cleanly.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#1E5E44]/20 bg-white px-3.5 py-1.5 shadow-2xs md:self-auto">
            <Zap className="h-3.5 w-3.5 text-[#1E5E44]" />
            <span className="font-mono text-xs font-medium text-[#1E5E44]">
              99/100 Speed Score
            </span>
          </div>
        </motion.div>

        {/* Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#6E6B64]">INDUSTRY:</span>
            <div className="inline-flex rounded-full border border-black/[0.08] bg-white p-0.5">
              {labPresets.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`rounded-full px-3.5 py-1 font-mono text-xs transition-colors ${
                    activeTab === idx
                      ? 'bg-[#121211] text-white font-medium'
                      : 'text-[#6E6B64] hover:text-[#121211]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            role="group"
            aria-label="Toggle device preview"
            className="inline-flex items-center rounded-full border border-black/[0.08] bg-white p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs transition-all ${
                viewport === 'desktop'
                  ? 'bg-[#121211] text-white font-semibold'
                  : 'text-[#6E6B64] hover:text-[#121211]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs transition-all ${
                viewport === 'mobile'
                  ? 'bg-[#121211] text-white font-semibold'
                  : 'text-[#6E6B64] hover:text-[#121211]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Mobile</span>
            </button>
          </div>
        </div>

        {/* Browser Frame Container */}
        <div className="mt-5 flex justify-center">
          <div
            className={`luxury-panel overflow-hidden rounded-3xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              viewport === 'mobile' ? 'w-full max-w-[380px]' : 'w-full'
            }`}
          >
            <div className="flex items-center justify-between border-b border-black/[0.07] bg-[#FAF8F4] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
              </div>
              <div className="flex items-center gap-2 rounded-md border border-black/[0.06] bg-white px-3 py-1 font-mono text-[11px] text-[#3A3936]">
                <ShieldCheck className="h-3 w-3 text-[#1E5E44]" />
                <span>https://{current.domain}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-[#6E6B64]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1E5E44]" />
                LIVE
              </div>
            </div>

            <div className="bg-white p-5 sm:p-9">
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#121211]">
                  {current.brand}
                </span>
                <div className="flex items-center gap-2.5">
                  {viewport === 'desktop' && (
                    <span className="hidden sm:inline-flex items-center gap-1 text-xs text-[#6E6B64]">
                      <MapPin className="h-3 w-3 text-[#8C6D46]" />
                      Directions
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1E5E44]/20 bg-[#1E5E44]/[0.06] px-3 py-1 text-[11px] font-medium text-[#1E5E44]">
                    <MessageCircle className="h-3 w-3" />
                    WhatsApp
                  </span>
                </div>
              </div>

              <div
                className={`mt-6 grid gap-6 ${
                  viewport === 'desktop' ? 'md:grid-cols-12 md:items-center' : 'grid-cols-1'
                }`}
              >
                <div className={viewport === 'desktop' ? 'md:col-span-7' : ''}>
                  <span className="inline-block rounded-full border border-[#8C6D46]/25 bg-[#F3EFE6] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#8C6D46] uppercase">
                    {current.tag}
                  </span>
                  <h3 className="font-editorial mt-3 text-3xl font-semibold text-[#121211] sm:text-4xl">
                    {current.headline}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3A3936]">
                    {current.sub}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#121211] px-4 py-2 text-xs font-semibold text-white">
                      <CalendarCheck className="h-3.5 w-3.5" />
                      {current.cta}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-[#FBF9F5] px-4 py-2 text-xs font-medium text-[#3A3936]">
                      {current.statLabel}:{' '}
                      <strong className="font-mono text-[#1E5E44]">{current.statValue}</strong>
                    </span>
                  </div>
                </div>

                <div
                  className={`space-y-2.5 ${
                    viewport === 'desktop' ? 'md:col-span-5' : ''
                  }`}
                >
                  {current.cards.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-xl border border-black/[0.07] bg-[#FBF9F5] px-4 py-3"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[#121211]">
                          {item.title}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#6E6B64]">
                          {item.meta}
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6B64]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
