import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { FIVERR_URL, pricingTiers } from '../data/portfolioData';

export function PricingSection() {
  return (
    <section id="pricing" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.16em] text-indigo-400 uppercase">
            Transparent Packages
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Fixed-scope pricing. Zero surprises.
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Choose the tier that fits your business stage. All orders are protected by
            Fiverr milestone escrow.
          </p>
        </motion.div>

        {/* 3 Pricing Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {pricingTiers.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.4, 0, 0.2, 1],
              }}
              className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
                tier.popular
                  ? 'border border-indigo-500/45 bg-gradient-to-b from-indigo-500/[0.11] via-[#101016] to-[#09090B] shadow-[0_0_55px_-18px_rgba(99,102,241,0.45)]'
                  : 'glass-card glass-card-hover'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-[#141424] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-indigo-200 shadow-lg">
                    <Sparkles className="h-3 w-3 text-indigo-400" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-emerald-400">
                    {tier.delivery}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                  {tier.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-bold tracking-tight text-white">
                    {tier.price}
                  </span>
                  <span className="text-xs text-zinc-500">one-time build</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {tier.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
                    tier.popular
                      ? 'bg-white text-zinc-950 hover:bg-zinc-200 shadow-[0_0_25px_-5px_rgba(255,255,255,0.35)]'
                      : 'border border-white/[0.12] bg-white/[0.05] text-white hover:border-white/25 hover:bg-white/[0.1]'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
