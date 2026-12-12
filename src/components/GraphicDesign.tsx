import { motion, useReducedMotion } from 'framer-motion';
import type { GraphicItem } from '../types';

interface GraphicDesignProps {
  graphics: GraphicItem[];
  onSelectGraphic: (graphic: GraphicItem) => void;
}

export function GraphicDesign({ graphics, onSelectGraphic }: GraphicDesignProps) {
  const prefersReduced = useReducedMotion();

  if (graphics.length === 0) return null;

  return (
    <section
      id="graphic-design"
      className="scroll-mt-24 border-t border-white/10 bg-[#0B1221] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:mb-10 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#00D4FF]">
              <span>04</span>
              <span className="h-px w-8 bg-[#00D4FF]/60" />
              <span>Graphic Design</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
              Graphic Design
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Brand posters, promotional campaigns, and print-ready social creatives crafted in Photoshop, Illustrator, and Canva.
          </p>
        </motion.div>

        {/* Clean masonry layout: fits different poster ratios naturally without cropping */}
        <div className="columns-1 gap-4 space-y-4 sm:columns-2 sm:gap-5 sm:space-y-5 lg:columns-3">
          {graphics.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectGraphic(item)}
              aria-label={item.alt}
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: Math.min(idx * 0.06, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#111827] p-0 shadow-lg transition-all duration-300 hover:border-[#00D4FF]/70 hover:shadow-[0_14px_40px_rgba(0,212,255,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
