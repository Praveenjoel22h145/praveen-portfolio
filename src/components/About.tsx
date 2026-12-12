import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import siteData from '../data/site.json';

export function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-24 border-t border-white/10 bg-[#0B1221] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#00D4FF]">
            <span>Profile</span>
            <span className="h-px w-8 bg-[#00D4FF]/60" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            About &amp; Experience
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Photo + Bio + Education */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 lg:col-span-5"
          >
            {/* Studio Viewfinder Portrait Card */}
            <div className="relative overflow-hidden rounded-3xl border border-[#00D4FF]/25 bg-gradient-to-br from-[#162036] via-[#111827] to-[#080D1A] p-5 shadow-[0_0_40px_rgba(0,212,255,0.12)] sm:p-6">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-[#080D1A] shadow-[0_0_28px_rgba(0,212,255,0.18)]">
                <img
                  src="/images/profile.webp"
                  alt={siteData.person.name}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5 text-center">
                <div className="font-display text-xl font-bold text-[#F8FAFC]">
                  {siteData.person.name}
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs text-[#CBD5E1]">
                  <MapPin className="h-3.5 w-3.5 text-[#00D4FF]" />
                  {siteData.person.address}
                </div>
              </div>

              {/* Camera frame corner ticks */}
              <span aria-hidden="true" className="absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-[#00D4FF]/70" />
              <span aria-hidden="true" className="absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-[#00D4FF]/70" />
              <span aria-hidden="true" className="absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#00D4FF]/70" />
              <span aria-hidden="true" className="absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[#00D4FF]/70" />
            </div>

            <p className="text-base leading-relaxed text-[#CBD5E1]">{siteData.person.bio}</p>

            {/* Education */}
            <div className="rounded-2xl border border-white/10 bg-[#111827] p-6">
              <div className="mb-4 flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-[#00D4FF]">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
              <div className="space-y-4">
                {siteData.education.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-white/15 pl-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-xs text-[#00D4FF]">{edu.period}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-[#94A3B8]">{edu.institution}</p>
                    <p className="mt-1 font-mono text-xs text-[#64748B]">{edu.score}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4 text-xs text-[#94A3B8]">
                <span className="font-mono uppercase tracking-wider text-[#64748B]">Languages:</span>
                {siteData.person.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[#F8FAFC]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-[#00D4FF]">
              <Briefcase className="h-4 w-4" />
              <span>Experience Timeline</span>
            </div>

            <div className="relative space-y-6 before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-px before:bg-white/15">
              {siteData.experience.map((item, idx) => (
                <motion.article
                  key={`${item.role}-${item.company}`}
                  initial={prefersReduced ? false : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-9"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full border ${
                      item.current
                        ? 'border-[#00D4FF] bg-[#00D4FF]/20 shadow-[0_0_16px_rgba(0,212,255,0.5)]'
                        : 'border-white/25 bg-[#111827]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.current ? 'bg-[#00D4FF]' : 'bg-[#94A3B8]'
                      }`}
                    />
                  </span>

                  <div className="rounded-2xl border border-white/10 bg-[#111827] p-6 transition-colors hover:border-white/20">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                        {item.role}
                      </h3>
                      <span className="rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-0.5 font-mono text-xs font-medium text-[#00D4FF]">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#CBD5E1]">{item.company}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#94A3B8]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
