import { motion } from 'framer-motion';
import { processSteps } from '../data/portfolioData';

export function SelectedExperience() {
  return (
    <section id="process" className="relative border-t border-black/[0.08] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#1E5E44] uppercase">
            Sprint Execution • 7-Day Milestones
          </span>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#121211] sm:text-5xl">
            From kickoff to live domain in one week.
          </h2>
          <p className="mt-3 text-base text-[#3A3936]">
            Every build follows a disciplined three-stage sprint—giving you daily
            visibility from Day 1 wireframe to Day 7 handover.
          </p>
        </motion.div>

        {/* Horizontal 3-Column Editorial Timeline */}
        <div className="relative mt-14">
          <div className="pointer-events-none absolute top-4 left-0 right-0 hidden h-px bg-black/[0.1] lg:block" />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.days}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col"
              >
                <div className="relative z-10 mb-5 flex items-center gap-3">
                  <span className="inline-flex items-center rounded-full border border-[#8C6D46]/30 bg-[#F3EFE6] px-4 py-1.5 font-mono text-xs font-semibold text-[#121211]">
                    {step.days}
                  </span>
                  <span className="font-mono text-[11px] text-[#6E6B64]">
                    {step.phase}
                  </span>
                </div>

                <div className="luxury-panel-hover flex-1 rounded-2xl border border-black/[0.08] bg-[#FBF9F5] p-7">
                  <h3 className="font-serif text-2xl font-semibold text-[#121211]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3A3936]">
                    {step.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-black/[0.07] pt-5">
                    {step.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-black/[0.08] bg-white px-2.5 py-1 font-mono text-[11px] text-[#3A3936]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
