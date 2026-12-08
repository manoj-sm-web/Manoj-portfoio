import { motion } from 'framer-motion';
import { metrics, philosophyPillars } from '../data/portfolioData';

export function CreativePhilosophy() {
  return (
    <section id="philosophy" className="relative border-t border-black/[0.08] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro + Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#8C6D46] uppercase">
              Creative Philosophy
            </span>
            <h2 className="font-editorial mt-3 text-4xl font-semibold leading-[1.08] text-[#121211] sm:text-5xl">
              Crafted like a flagship brand, shipped in{' '}
              <span className="italic font-normal text-[#8C6D46]">seven days</span>.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3A3936]">
              Local businesses shouldn’t have to choose between slow, overpriced agencies
              and generic templates. My sprint studio brings international editorial craft
              to showrooms, clinics, and service leaders.
            </p>

            {/* Editorial Portrait */}
            <div className="mt-8 champagne-panel flex items-center gap-4 rounded-2xl p-3.5">
              <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-[#121211]">
                <img
                  src={`${import.meta.env.BASE_URL}images/manoj-editorial.jpg`}
                  alt="Manoj S M — Creative Philosophy & Sprint Lead"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#8C6D46]">
                  Studio Principle
                </div>
                <div className="font-serif text-xl font-semibold text-[#121211]">
                  Manoj S M
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#3A3936]">
                  Direct 1-on-1 collaboration from Day 1 strategy to Day 7 launch.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Philosophy Pillars + Proof Metrics */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {philosophyPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="py-7"
                >
                  <div className="flex items-start gap-5">
                    <span className="font-mono text-xs font-semibold text-[#8C6D46] pt-1">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#121211]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3A3936]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 4 Real Proof Metrics */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {metrics.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-black/[0.08] bg-[#FBF9F5] p-4"
                >
                  <div className="font-serif text-3xl font-semibold text-[#121211]">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#3A3936]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
