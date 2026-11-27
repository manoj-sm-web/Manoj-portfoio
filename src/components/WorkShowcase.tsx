import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Eye, Zap } from 'lucide-react';
import { projects, type ProjectCaseStudy } from '../data/portfolioData';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const accentStyles: Record<ProjectCaseStudy['accentColor'], { badge: string; dot: string; glow: string }> = {
  amber: {
    badge: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
    dot: 'bg-amber-400',
    glow: 'group-hover:shadow-[0_0_40px_-14px_rgba(245,158,11,0.22)]',
  },
  indigo: {
    badge: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-300',
    dot: 'bg-indigo-400',
    glow: 'group-hover:shadow-[0_0_40px_-14px_rgba(99,102,241,0.25)]',
  },
  emerald: {
    badge: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
    glow: 'group-hover:shadow-[0_0_40px_-14px_rgba(16,185,129,0.22)]',
  },
  sky: {
    badge: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
    dot: 'bg-sky-400',
    glow: 'group-hover:shadow-[0_0_40px_-14px_rgba(56,189,248,0.22)]',
  },
};

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-indigo-400 uppercase">
              Selected Work • Niche Case Studies
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for high-trust local &amp; regional brands.
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Every demo below represents a complete, conversion-ready website architecture
              engineered to launch in 7 days or less.
            </p>
          </div>

          <div className="font-mono text-xs text-zinc-500">
            Click any card to launch interactive demo
          </div>
        </motion.div>

        {/* 2x2 Bento Grid */}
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
                  ease: [0.4, 0, 0.2, 1],
                }}
                onClick={() => onSelectProject(project)}
                className={`glass-card glass-card-hover group flex cursor-pointer flex-col justify-between rounded-2xl p-5 sm:p-6 ${accent.glow}`}
              >
                <div>
                  {/* Realistic Browser Frame Preview */}
                  <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0B0E] transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.01]">
                    {/* Browser Bar */}
                    <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-3.5 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-zinc-700" />
                        <span className="h-2 w-2 rounded-full bg-zinc-700" />
                        <span className="h-2 w-2 rounded-full bg-zinc-700" />
                      </div>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {project.url}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                        <Zap className="h-2.5 w-2.5" />
                        {project.speedScore}
                      </span>
                    </div>

                    {/* Mini Interactive-Looking Site Snapshot */}
                    <div className="relative p-4 sm:p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-zinc-300">
                          {project.demoConfig.brandMark}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] ${accent.badge}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                          {project.deliveryDays}-Day Build
                        </span>
                      </div>

                      <div className="mt-4">
                        <div className="text-sm font-semibold text-white sm:text-base">
                          {project.demoConfig.heroHeadline}
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                          {project.demoConfig.heroSub}
                        </p>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {project.demoConfig.tabs[0].items.slice(0, 2).map((item) => (
                          <div
                            key={item.name}
                            className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5"
                          >
                            <div className="truncate text-[11px] font-medium text-zinc-200">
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
                      <span className="font-mono text-[11px] text-emerald-400">
                        {project.outcomeMetric}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold tracking-tight text-white group-hover:text-indigo-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.tagline}
                    </p>

                    {/* Category Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Key Features */}
                    <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-xs text-zinc-400"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400/80" />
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
                    className="inline-flex w-full items-center justify-between rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-3 text-xs font-semibold text-white transition-all group-hover:border-white/20 group-hover:bg-white/[0.08]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Eye className="h-3.5 w-3.5 text-indigo-400" />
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
