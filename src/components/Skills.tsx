import { motion, useReducedMotion } from 'framer-motion';
import { Clapperboard, Palette, Sparkles } from 'lucide-react';
import siteData from '../data/site.json';

const CATEGORY_ICON: Record<string, typeof Clapperboard> = {
  Video: Clapperboard,
  Design: Palette,
  AI: Sparkles,
};

export function Skills() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" className="scroll-mt-24 border-t border-white/10 bg-[#080D1A] py-20 sm:py-28">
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
              <span>Toolkit</span>
              <span className="h-px w-8 bg-[#00D4FF]/60" />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
              Skills &amp; Tools
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8] sm:text-base">
            From frame-accurate cuts and motion design to generative AI pipelines and workflow automation.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {siteData.skills.map((group, groupIdx) => {
            const Icon = CATEGORY_ICON[group.category] ?? Sparkles;
            return (
              <motion.div
                key={group.category}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: groupIdx * 0.1 }}
                className="flex flex-col rounded-3xl border border-white/10 bg-[#111827] p-6 transition-colors hover:border-[#00D4FF]/40 sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 text-[#00D4FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#64748B]">
                    0{groupIdx + 1}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  {group.category}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">{group.tagline}</p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((tool, toolIdx) => (
                    <motion.span
                      key={tool}
                      initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: 0.05 * toolIdx }}
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#161F33] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#00D4FF]/60 hover:text-[#00D4FF]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                      {tool}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-[#111827]/80 px-5 py-4 text-xs text-[#94A3B8]">
          <span className="font-mono uppercase tracking-wider text-[#00D4FF]">Strengths:</span>
          {siteData.person.otherSkills.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[#E2E8F0]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
