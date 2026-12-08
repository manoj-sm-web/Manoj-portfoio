import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { capabilities } from '../data/portfolioData';

export function CapabilitiesSection() {
  const [selectedId, setSelectedId] = useState(capabilities[0].id);
  const current = capabilities.find((c) => c.id === selectedId) ?? capabilities[0];

  return (
    <section id="capabilities" className="relative border-t border-black/[0.08] bg-[#FBF9F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#8C6D46] uppercase">
            Capabilities &amp; Craft
          </span>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#121211] sm:text-5xl">
            Everything required to launch, in one studio.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Interactive Selector List */}
          <div className="space-y-3 lg:col-span-5">
            {capabilities.map((cap) => {
              const isSelected = cap.id === selectedId;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setSelectedId(cap.id)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all ${
                    isSelected
                      ? 'border-[#121211] bg-[#121211] text-white shadow-[0_14px_30px_-14px_rgba(18,18,17,0.35)]'
                      : 'border-black/[0.08] bg-white text-[#121211] hover:border-[#8C6D46]/40 hover:bg-[#F3EFE6]/60'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? 'text-[#EAE3D5]' : 'text-[#8C6D46]'
                      }`}
                    >
                      {cap.number}
                    </span>
                    <span className="text-sm font-semibold sm:text-base">
                      {cap.title}
                    </span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform ${
                      isSelected ? 'translate-x-0.5 text-[#EAE3D5]' : 'text-[#6E6B64]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detailed Capability Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="luxury-panel flex h-full flex-col justify-between rounded-3xl p-7 sm:p-10"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#8C6D46]">
                    CAPABILITY {current.number}
                  </span>
                  <h3 className="font-editorial mt-2 text-3xl font-semibold text-[#121211] sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#3A3936] sm:text-base">
                    {current.summary}
                  </p>

                  <div className="mt-8 grid gap-3 border-t border-black/[0.08] pt-6 sm:grid-cols-2">
                    {current.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-black/[0.06] bg-[#FBF9F5] px-4 py-3 text-xs font-medium text-[#121211]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E5E44]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-black/[0.08] pt-6">
                  <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-[#6E6B64]">
                    Stack:
                  </span>
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/[0.08] bg-[#F3EFE6] px-3 py-1 font-mono text-[11px] font-medium text-[#3A3936]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
