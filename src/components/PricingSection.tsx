import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { FIVERR_URL, pricingTiers } from '../data/portfolioData';

export function PricingSection() {
  return (
    <section id="pricing" className="relative border-t border-black/[0.06] bg-[#FAF9F6] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.16em] text-indigo-600 uppercase">
            Transparent Packages
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#111113] sm:text-4xl">
            Fixed-scope pricing. Zero surprises.
          </h2>
          <p className="mt-3 text-base text-zinc-600">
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
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
                tier.popular
                  ? 'border border-indigo-600/35 bg-white shadow-[0_20px_50px_-20px_rgba(79,70,229,0.22)] ring-1 ring-indigo-500/15'
                  : 'editorial-surface editorial-surface-hover'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111113] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-white shadow-sm">
                    <Sparkles className="h-3 w-3 text-indigo-300" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-emerald-700">
                    {tier.delivery}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#111113]">
                  {tier.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-bold tracking-tight text-[#111113]">
                    {tier.price}
                  </span>
                  <span className="text-xs text-zinc-500">one-time build</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {tier.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-black/[0.06] pt-6">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-zinc-700"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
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
                      ? 'bg-[#111113] text-white hover:bg-zinc-800 shadow-[0_8px_20px_-8px_rgba(17,17,19,0.45)]'
                      : 'border border-black/[0.12] bg-[#FAF9F6] text-[#111113] hover:border-black/25 hover:bg-zinc-100'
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
