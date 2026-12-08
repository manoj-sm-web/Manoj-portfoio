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
import { CONTACT_INFO, type ProjectCaseStudy } from '../data/portfolioData';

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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121211]/55 p-3 backdrop-blur-sm sm:p-6"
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
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-black/[0.1] bg-white shadow-2xl"
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] bg-[#FBF9F5] px-4 py-3.5 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#8C6D46]">
                    {project.number}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#121211] sm:text-xl">
                    {project.title}
                  </h3>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#1E5E44]/20 bg-[#1E5E44]/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#1E5E44]">
                    <Zap className="h-3 w-3" />
                    {project.speedScore}/100 Speed
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#6E6B64]">
                  {project.niche} • Delivered in {project.deliveryDays} Days
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="inline-flex rounded-full border border-black/[0.08] bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setDevice('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                      device === 'desktop'
                        ? 'bg-[#121211] text-white font-semibold'
                        : 'text-[#6E6B64] hover:text-[#121211]'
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
                        ? 'bg-[#121211] text-white font-semibold'
                        : 'text-[#6E6B64] hover:text-[#121211]'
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
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#3A3936] transition-colors hover:bg-[#F3EFE6] hover:text-[#121211]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Live Demo Canvas */}
            <div className="flex-1 overflow-y-auto bg-[#F3EFE6] p-4 sm:p-6">
              <div className="flex justify-center">
                <div
                  className={`overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-sm transition-all duration-500 ${
                    device === 'mobile' ? 'w-full max-w-[375px]' : 'w-full'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FBF9F5] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-black/15" />
                      <span className="h-2 w-2 rounded-full bg-black/15" />
                      <span className="h-2 w-2 rounded-full bg-black/15" />
                    </div>
                    <span className="font-mono text-[11px] text-[#6E6B64]">
                      https://{project.url}
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#1E5E44]">SSL</span>
                  </div>

                  <div className="p-5 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-4">
                      <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#121211]">
                        {project.demoConfig.brandMark}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-[#6E6B64]">
                        <span className="hidden sm:inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-[#8C6D46]" />
                          {project.demoConfig.location}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#1E5E44]">
                          <Phone className="h-3 w-3" />
                          {project.demoConfig.phone}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6">
                      <h4 className="font-editorial text-2xl font-semibold text-[#121211] sm:text-4xl">
                        {project.demoConfig.heroHeadline}
                      </h4>
                      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#3A3936]">
                        {project.demoConfig.heroSub}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => setBookedItem(project.demoConfig.primaryCta)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#121211] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2927]"
                        >
                          <CalendarCheck className="h-3.5 w-3.5" />
                          {project.demoConfig.primaryCta}
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookedItem(project.demoConfig.secondaryCta)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1E5E44]/25 bg-[#1E5E44]/[0.06] px-4 py-2 text-xs font-semibold text-[#1E5E44] transition-colors hover:bg-[#1E5E44]/12"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          {project.demoConfig.secondaryCta}
                        </button>
                      </div>

                      {bookedItem && (
                        <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#1E5E44]/20 bg-[#1E5E44]/[0.06] px-3 py-1.5 text-xs text-[#1E5E44]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Interactive action triggered: <strong>{bookedItem}</strong> (ready for live WhatsApp / booking webhook).
                        </div>
                      )}
                    </div>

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
                                  ? 'border border-[#8C6D46]/40 bg-[#F3EFE6] font-medium text-[#121211]'
                                  : 'border border-black/[0.08] bg-[#FBF9F5] text-[#6E6B64] hover:text-[#121211]'
                              }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                        <span className="font-mono text-[11px] text-[#6E6B64]">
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
                            className="cursor-pointer rounded-xl border border-black/[0.07] bg-[#FBF9F5] p-4 transition-all hover:border-[#8C6D46]/40 hover:bg-white hover:shadow-xs"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold text-[#121211]">
                                {item.name}
                              </span>
                              {item.badge && (
                                <span className="shrink-0 rounded-full border border-black/[0.08] bg-white px-2 py-0.5 font-mono text-[10px] text-[#3A3936]">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1.5 text-xs text-[#6E6B64]">{item.meta}</p>
                            <div className="mt-3 flex items-center justify-between border-t border-black/[0.06] pt-2.5">
                              <span className="font-mono text-xs font-medium text-[#1E5E44]">
                                {item.priceOrInfo}
                              </span>
                              <span className="font-mono text-[10px] text-[#6E6B64]">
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
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] bg-[#FBF9F5] px-4 py-3.5 sm:px-6">
              <p className="text-xs text-[#3A3936]">
                <strong className="text-[#121211]">Outcome:</strong> {project.outcomeMetric}
              </p>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#121211] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2927]"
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
