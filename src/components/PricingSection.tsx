import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { CONTACT_INFO, pricingTiers } from '../data/portfolioData';

export function PricingSection() {
  return (
    <section id="pricing" className="relative border-t border-black/[0.08] bg-[#FBF9F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#8C6D46] uppercase">
            Transparent Investment
          </span>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#121211] sm:text-5xl">
            Fixed-scope packages. Zero retainers.
          </h2>
          <p className="mt-3 text-base text-[#3A3936]">
            Choose the tier that fits your business stage. Book directly on WhatsApp or
            email with clear daily milestones.
          </p>
        </motion.div>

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
              className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-9 transition-all duration-300 ${
                tier.popular
                  ? 'border border-[#8C6D46]/55 bg-white shadow-[0_28px_60px_-24px_rgba(140,109,70,0.28)] ring-1 ring-[#8C6D46]/20'
                  : 'luxury-panel luxury-panel-hover'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#121211] px-4 py-1 font-mono text-[11px] font-semibold tracking-wide text-[#EAE3D5] shadow-sm">
                    <Sparkles className="h-3 w-3 text-[#EAE3D5]" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <span className="font-mono text-xs font-medium text-[#1E5E44]">
                  {tier.delivery}
                </span>

                <h3 className="font-serif mt-2 text-3xl font-semibold text-[#121211]">
                  {tier.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-5xl font-semibold tracking-tight text-[#121211]">
                    {tier.price}
                  </span>
                  <span className="font-mono text-xs text-[#6E6B64]">one-time build</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3A3936]">
                  {tier.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-black/[0.08] pt-6">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#3A3936]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5E44]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all active:scale-[0.98] ${
                    tier.popular
                      ? 'bg-[#121211] text-white hover:bg-[#2A2927] shadow-[0_12px_25px_-10px_rgba(18,18,17,0.45)]'
                      : 'border border-black/[0.12] bg-[#FBF9F5] text-[#121211] hover:border-[#8C6D46] hover:bg-[#F3EFE6]'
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
