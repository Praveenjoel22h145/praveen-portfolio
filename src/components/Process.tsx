import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import siteData from '../data/site.json';

export function Process() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="process" className="scroll-mt-24 border-t border-white/10 bg-[#0B1221] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#00D4FF]">
              <span>Workflow</span>
              <span className="h-px w-8 bg-[#00D4FF]/60" />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
              How I Work
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8] sm:text-base">
            A repeatable four-stage production pipeline built for speed, brand consistency, and scroll-stopping hooks.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteData.process.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.09 }}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111827] p-6 transition-all hover:border-[#00D4FF]/50"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold tracking-widest text-[#00D4FF]">
                    {item.step}
                  </span>
                  {idx < siteData.process.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-white/25 transition-colors group-hover:text-[#00D4FF] lg:block" />
                  )}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-0 bg-[#00D4FF] transition-all duration-500 group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
