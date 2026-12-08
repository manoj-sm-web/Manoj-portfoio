import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Eye, Zap } from 'lucide-react';
import { projects, type ProjectCaseStudy } from '../data/portfolioData';

interface SignatureProjectsProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function SignatureProjects({ onSelectProject }: SignatureProjectsProps) {
  return (
    <section id="work" className="relative border-t border-black/[0.08] bg-[#FBF9F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-black/[0.08] pb-10 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#8C6D46] uppercase">
              Signature Projects • 01 — 04
            </span>
            <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#121211] sm:text-5xl">
              Selected business case studies.
            </h2>
            <p className="mt-3 text-base text-[#3A3936]">
              Each build is crafted for a specific local or regional industry—balancing
              editorial poise with immediate WhatsApp and booking conversion.
            </p>
          </div>
          <div className="font-mono text-xs text-[#6E6B64]">
            Click any case study to test live demo
          </div>
        </motion.div>

        {/* Alternating Asymmetric Case Study Rows */}
        <div className="mt-14 space-y-14">
          {projects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onSelectProject(project)}
                className="luxury-panel luxury-panel-hover group cursor-pointer overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Visual Browser Preview */}
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F3EFE6] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]">
                      <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#EAE3D5]/70 px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-black/20" />
                          <span className="h-2 w-2 rounded-full bg-black/20" />
                          <span className="h-2 w-2 rounded-full bg-black/20" />
                        </div>
                        <span className="font-mono text-[10px] text-[#3A3936]">
                          {project.url}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-[#1E5E44]">
                          <Zap className="h-2.5 w-2.5" />
                          {project.speedScore}
                        </span>
                      </div>

                      <div className="bg-white p-5 sm:p-6">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#121211]">
                            {project.demoConfig.brandMark}
                          </span>
                          <span className="rounded-full border border-black/[0.08] bg-[#FBF9F5] px-2.5 py-0.5 font-mono text-[10px] text-[#6E6B64]">
                            {project.deliveryDays}-Day Build
                          </span>
                        </div>

                        <h4 className="font-editorial mt-4 text-2xl font-semibold text-[#121211]">
                          {project.demoConfig.heroHeadline}
                        </h4>
                        <p className="mt-1.5 line-clamp-2 text-xs text-[#6E6B64]">
                          {project.demoConfig.heroSub}
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                          {project.demoConfig.tabs[0].items.slice(0, 2).map((item) => (
                            <div
                              key={item.name}
                              className="rounded-xl border border-black/[0.07] bg-[#FBF9F5] p-3"
                            >
                              <div className="truncate text-xs font-semibold text-[#121211]">
                                {item.name}
                              </div>
                              <div className="mt-0.5 truncate font-mono text-[10px] text-[#1E5E44]">
                                {item.priceOrInfo}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Case Study Details */}
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[#8C6D46]">
                        {project.number} / {project.niche}
                      </span>
                      <span className="rounded-full border border-[#1E5E44]/20 bg-[#1E5E44]/[0.06] px-3 py-0.5 font-mono text-[11px] font-medium text-[#1E5E44]">
                        {project.outcomeMetric}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-3xl font-semibold text-[#121211] transition-colors group-hover:text-[#8C6D46] sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#3A3936] sm:text-base">
                      {project.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-black/[0.07] pt-5">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-xs text-[#3A3936] sm:text-sm"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E5E44]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-black/[0.08] bg-[#FBF9F5] px-3 py-1 font-mono text-[11px] text-[#6E6B64]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        className="inline-flex items-center gap-2.5 rounded-full border border-black/[0.12] bg-[#FBF9F5] px-6 py-3 text-xs font-semibold text-[#121211] transition-all group-hover:border-[#121211] group-hover:bg-[#121211] group-hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Launch Interactive Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
