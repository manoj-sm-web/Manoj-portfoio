import { motion } from 'framer-motion';
import { metrics } from '../data/portfolioData';

export function MetricsStrip() {
  return (
    <section className="relative border-y border-black/[0.06] bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="editorial-surface-hover group relative rounded-2xl border border-black/[0.07] bg-[#FAF9F6] p-6"
            >
              <div className="font-mono text-3xl font-semibold tracking-tight text-[#111113] sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-[#111113]">
                {metric.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
