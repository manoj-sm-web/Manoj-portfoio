import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Eye, Zap } from 'lucide-react';
import { projects, type ProjectCaseStudy } from '../data/portfolioData';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const accentStyles: Record<ProjectCaseStudy['accentColor'], { badge: string; dot: string }> = {
  amber: {
    badge: 'border-amber-600/20 bg-amber-50 text-amber-800',
    dot: 'bg-amber-600',
  },
  indigo: {
    badge: 'border-indigo-600/20 bg-indigo-50 text-indigo-800',
    dot: 'bg-indigo-600',
  },
  emerald: {
    badge: 'border-emerald-600/20 bg-emerald-50 text-emerald-800',
    dot: 'bg-emerald-600',
  },
  sky: {
    badge: 'border-sky-600/20 bg-sky-50 text-sky-800',
    dot: 'bg-sky-600',
  },
};

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  return (
    <section id="work" className="relative bg-[#FAF9F6] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-indigo-600 uppercase">
              Selected Work • Niche Case Studies
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#111113] sm:text-4xl">
              Built for high-trust local &amp; regional brands.
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Every demo below represents a complete, conversion-ready website architecture
              engineered to launch in 7 days or less.
            </p>
          </div>

          <div className="font-mono text-xs text-zinc-500">
            Click any card to launch interactive demo
          </div>
        </motion.div>

        {/* 2x2 Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, idx) => {
            const accent = accentStyles[project.accentColor];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => onSelectProject(project)}
                className="editorial-surface editorial-surface-hover group flex cursor-pointer flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  {/* Realistic Browser Frame Preview */}
                  <div className="overflow-hidden rounded-xl border border-black/[0.08] bg-[#FAF9F6] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.01]">
                    {/* Browser Bar */}
                    <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#F2F0EB] px-3.5 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-zinc-300" />
                        <span className="h-2 w-2 rounded-full bg-zinc-300" />
                        <span className="h-2 w-2 rounded-full bg-zinc-300" />
                      </div>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {project.url}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-emerald-700">
                        <Zap className="h-2.5 w-2.5" />
                        {project.speedScore}
                      </span>
                    </div>

                    {/* Mini Interactive-Looking Site Snapshot */}
                    <div className="bg-white p-4 sm:p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#111113]">
                          {project.demoConfig.brandMark}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${accent.badge}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                          {project.deliveryDays}-Day Build
                        </span>
                      </div>

                      <div className="mt-4">
                        <div className="text-sm font-semibold text-[#111113] sm:text-base">
                          {project.demoConfig.heroHeadline}
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs text-zinc-600">
                          {project.demoConfig.heroSub}
                        </p>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {project.demoConfig.tabs[0].items.slice(0, 2).map((item) => (
                          <div
                            key={item.name}
                            className="rounded-lg border border-black/[0.06] bg-[#FAF9F6] p-2.5"
                          >
                            <div className="truncate text-[11px] font-medium text-[#111113]">
                              {item.name}
                            </div>
                            <div className="mt-0.5 truncate font-mono text-[10px] text-zinc-500">
                              {item.priceOrInfo}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-zinc-500">
                        {project.number} / {project.niche}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-emerald-700">
                        {project.outcomeMetric}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold tracking-tight text-[#111113] transition-colors group-hover:text-indigo-600">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {project.tagline}
                    </p>

                    {/* Category Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-black/[0.08] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] text-zinc-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Key Features */}
                    <ul className="mt-5 space-y-2 border-t border-black/[0.06] pt-4">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-xs text-zinc-600"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Preview Live Demo Button */}
                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="inline-flex w-full items-center justify-between rounded-xl border border-black/[0.08] bg-[#FAF9F6] px-4 py-3 text-xs font-semibold text-[#111113] transition-all group-hover:border-black/20 group-hover:bg-[#111113] group-hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Eye className="h-3.5 w-3.5 text-indigo-600 transition-colors group-hover:text-indigo-300" />
                      Preview Live Demo
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
