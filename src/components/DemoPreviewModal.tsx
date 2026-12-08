import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Monitor,
  Smartphone,
  Zap,
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  CheckCircle2,
  CalendarCheck,
} from 'lucide-react';
import { FIVERR_URL, type ProjectCaseStudy } from '../data/portfolioData';

interface DemoPreviewModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function DemoPreviewModal({ project, onClose }: DemoPreviewModalProps) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [bookedItem, setBookedItem] = useState<string | null>(null);

  useEffect(() => {
    setActiveTabIdx(0);
    setDevice('desktop');
    setBookedItem(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111113]/55 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} Interactive Demo`}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-black/[0.1] bg-white shadow-2xl"
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] bg-[#FAF9F6] px-4 py-3.5 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-indigo-600">
                    {project.number}
                  </span>
                  <h3 className="text-sm font-bold text-[#111113] sm:text-base">
                    {project.title}
                  </h3>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-600/20 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800">
                    <Zap className="h-3 w-3" />
                    {project.speedScore}/100 Speed
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-zinc-600">
                  {project.niche} • Delivered in {project.deliveryDays} Days
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Desktop / Mobile Switcher */}
                <div className="inline-flex rounded-full border border-black/[0.08] bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setDevice('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                      device === 'desktop'
                        ? 'bg-[#111113] text-white font-semibold'
                        : 'text-zinc-500 hover:text-[#111113]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDevice('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                      device === 'mobile'
                        ? 'bg-[#111113] text-white font-semibold'
                        : 'text-zinc-500 hover:text-[#111113]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Mobile</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close demo preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-[#111113]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Live Demo Canvas */}
            <div className="flex-1 overflow-y-auto bg-[#F3F2EE] p-4 sm:p-6">
              <div className="flex justify-center">
                <div
                  className={`overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-sm transition-all duration-500 ${
                    device === 'mobile' ? 'w-full max-w-[375px]' : 'w-full'
                  }`}
                >
                  {/* Simulated Browser URL Bar */}
                  <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FAF9F6] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-zinc-300" />
                      <span className="h-2 w-2 rounded-full bg-zinc-300" />
                      <span className="h-2 w-2 rounded-full bg-zinc-300" />
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      https://{project.url}
                    </span>
                    <span className="font-mono text-[10px] font-medium text-emerald-700">SSL</span>
                  </div>

                  {/* Simulated Website Content */}
                  <div className="p-5 sm:p-8">
                    {/* Site Navbar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-4">
                      <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#111113]">
                        {project.demoConfig.brandMark}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-zinc-600">
                        <span className="hidden sm:inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-indigo-600" />
                          {project.demoConfig.location}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-emerald-700">
                          <Phone className="h-3 w-3" />
                          {project.demoConfig.phone}
                        </span>
                      </div>
                    </div>

                    {/* Site Hero */}
                    <div className="mt-6">
                      <h4 className="text-xl font-bold tracking-tight text-[#111113] sm:text-3xl">
                        {project.demoConfig.heroHeadline}
                      </h4>
                      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-600">
                        {project.demoConfig.heroSub}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => setBookedItem(project.demoConfig.primaryCta)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#111113] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                        >
                          <CalendarCheck className="h-3.5 w-3.5" />
                          {project.demoConfig.primaryCta}
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookedItem(project.demoConfig.secondaryCta)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          {project.demoConfig.secondaryCta}
                        </button>
                      </div>

                      {bookedItem && (
                        <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-emerald-600/20 bg-emerald-50 px-3 py-1.5 text-xs text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Interactive action triggered: <strong>{bookedItem}</strong> (ready for live WhatsApp / booking webhook).
                        </div>
                      )}
                    </div>

                    {/* Interactive Collection / Service Tabs */}
                    <div className="mt-8 border-t border-black/[0.06] pt-6">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex gap-2">
                          {project.demoConfig.tabs.map((tab, i) => (
                            <button
                              key={tab.label}
                              type="button"
                              onClick={() => setActiveTabIdx(i)}
                              className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
                                activeTabIdx === i
                                  ? 'border border-indigo-200 bg-indigo-50 font-medium text-indigo-800'
                                  : 'border border-black/[0.08] bg-[#FAF9F6] text-zinc-600 hover:text-[#111113]'
                              }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                        <span className="font-mono text-[11px] text-zinc-500">
                          Interactive Filter
                        </span>
                      </div>

                      <div
                        className={`mt-4 grid gap-3 ${
                          device === 'mobile' ? 'grid-cols-1' : 'sm:grid-cols-3'
                        }`}
                      >
                        {project.demoConfig.tabs[activeTabIdx]?.items.map((item) => (
                          <div
                            key={item.name}
                            onClick={() => setBookedItem(item.name)}
                            className="cursor-pointer rounded-xl border border-black/[0.07] bg-[#FAF9F6] p-4 transition-all hover:border-black/20 hover:bg-white hover:shadow-xs"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold text-[#111113]">
                                {item.name}
                              </span>
                              {item.badge && (
                                <span className="shrink-0 rounded-full border border-black/[0.08] bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-700">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1.5 text-xs text-zinc-600">{item.meta}</p>
                            <div className="mt-3 flex items-center justify-between border-t border-black/[0.06] pt-2.5">
                              <span className="font-mono text-xs font-medium text-emerald-700">
                                {item.priceOrInfo}
                              </span>
                              <span className="font-mono text-[10px] text-zinc-500">
                                Inquire →
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] bg-[#FAF9F6] px-4 py-3.5 sm:px-6">
              <p className="text-xs text-zinc-600">
                <strong className="text-[#111113]">Outcome:</strong> {project.outcomeMetric}
              </p>
              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111113] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                <span>Build a Similar Site in 7 Days</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
