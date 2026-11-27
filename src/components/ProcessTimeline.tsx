import { motion } from 'framer-motion';
import { processSteps } from '../data/portfolioData';

export function ProcessTimeline() {
  return (
    <section id="process" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-emerald-400 uppercase">
              The 7-Day Sprint Process
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From kickoff to live domain in one week.
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              A focused, milestone-driven sprint led directly by Manoj S M—no endless
              meetings or drawn-out agency handoffs.
            </p>
          </div>

          <div className="glass-card flex items-center gap-4 rounded-2xl p-3 pr-5 lg:max-w-sm">
            <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-white/[0.1] bg-[#09090B]">
              <img
                src={`${import.meta.env.BASE_URL}images/manoj-editorial.jpg`}
                alt="Manoj S M — 7-Day Sprint Lead"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#09090B] to-transparent" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-400">
                Your Sprint Lead
              </span>
              <div className="mt-0.5 text-sm font-bold text-white">Manoj S M</div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Daily progress updates from Day 1 wireframe to Day 7 launch.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Horizontal 3-Column Timeline */}
        <div className="relative mt-14">
          {/* Desktop connecting line */}
          <div className="pointer-events-none absolute top-7 left-0 right-0 hidden h-px bg-gradient-to-r from-indigo-500/40 via-emerald-500/40 to-white/10 lg:block" />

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
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="relative flex flex-col"
              >
                {/* Day Pill Node */}
                <div className="relative z-10 mb-5 flex items-center gap-3">
                  <span className="inline-flex items-center rounded-full border border-indigo-500/35 bg-[#09090B] px-4 py-1.5 font-mono text-xs font-semibold text-indigo-300 shadow-[0_0_20px_-4px_rgba(99,102,241,0.35)]">
                    {step.days}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {step.phase}
                  </span>
                </div>

                {/* Card */}
                <div className="glass-card glass-card-hover flex-1 rounded-2xl p-6">
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {step.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                    {step.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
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
