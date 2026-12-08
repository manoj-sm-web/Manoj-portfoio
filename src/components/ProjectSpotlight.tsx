import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Eye, ShieldCheck, Zap } from 'lucide-react';
import { projects, type ProjectCaseStudy } from '../data/portfolioData';

interface ProjectSpotlightProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectSpotlight({ onSelectProject }: ProjectSpotlightProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = projects[activeIdx];

  return (
    <section id="spotlight" className="relative border-t border-black/[0.08] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#8C6D46] uppercase">
              Featured Case Study • Spotlight
            </span>
            <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#121211] sm:text-5xl">
              Architecture built for conversion.
            </h2>
          </div>

          {/* Project Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-all ${
                  activeIdx === idx
                    ? 'bg-[#121211] text-white font-semibold shadow-sm'
                    : 'border border-black/[0.1] bg-[#FBF9F5] text-[#6E6B64] hover:border-black/25 hover:text-[#121211]'
                }`}
              >
                {p.number} • {p.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Spotlight Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid items-stretch gap-8 lg:grid-cols-12"
          >
            {/* Left: Large Browser Visual */}
            <div className="lg:col-span-7">
              <div className="luxury-panel flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="flex items-center justify-between border-b border-black/[0.07] bg-[#F3EFE6] px-5 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-md border border-black/[0.07] bg-white px-3 py-1 font-mono text-[11px] text-[#3A3936]">
                    <ShieldCheck className="h-3 w-3 text-[#1E5E44]" />
                    <span>https://{active.url}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#1E5E44]">
                    <Zap className="h-3 w-3" />
                    {active.speedScore}/100
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between bg-[#FBF9F5] p-6 sm:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#121211]">
                        {active.demoConfig.brandMark}
                      </span>
                      <span className="rounded-full border border-[#8C6D46]/30 bg-white px-3 py-1 font-mono text-[11px] text-[#8C6D46]">
                        {active.deliveryDays}-Day Build
                      </span>
                    </div>

                    <h3 className="font-editorial mt-7 text-3xl font-semibold leading-tight text-[#121211] sm:text-4xl">
                      {active.demoConfig.heroHeadline}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#3A3936]">
                      {active.demoConfig.heroSub}
                    </p>
                  </div>

                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {active.demoConfig.tabs[0].items.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl border border-black/[0.08] bg-white p-4"
                      >
                        <div className="text-xs font-semibold text-[#121211]">
                          {item.name}
                        </div>
                        <div className="mt-1 text-[11px] text-[#6E6B64]">
                          {item.meta}
                        </div>
                        <div className="mt-2.5 font-mono text-[11px] font-medium text-[#1E5E44]">
                          {item.priceOrInfo}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Editorial Rationale, Challenge & Solution */}
            <div className="flex flex-col justify-between rounded-3xl border border-black/[0.08] bg-[#FBF9F5] p-7 sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#6E6B64]">
                    {active.number} / {active.niche}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#1E5E44]">
                    {active.outcomeMetric}
                  </span>
                </div>

                <h3 className="font-editorial mt-3 text-3xl font-semibold text-[#121211]">
                  {active.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#3A3936]">
                  {active.rationale}
                </p>

                <div className="mt-6 space-y-4 border-t border-black/[0.08] pt-6">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#8C6D46]">
                      Challenge
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#3A3936]">
                      {active.challenge}
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#1E5E44]">
                      Solution
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#3A3936]">
                      {active.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/[0.08] bg-white px-3 py-1 font-mono text-[11px] text-[#3A3936]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(active)}
                  className="group inline-flex w-full items-center justify-between rounded-full bg-[#121211] px-6 py-3.5 text-xs font-semibold text-white transition-all hover:bg-[#2A2927]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Eye className="h-4 w-4 text-[#EAE3D5]" />
                    Open Interactive Demo
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
