import { motion } from 'framer-motion';
import { metrics } from '../data/portfolioData';

export function MetricsStrip() {
  return (
    <section className="relative py-10 sm:py-14">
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
                ease: [0.4, 0, 0.2, 1],
              }}
              className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-6"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-indigo-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-zinc-200">
                {metric.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
