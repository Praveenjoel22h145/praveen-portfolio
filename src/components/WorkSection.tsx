import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import siteData from '../data/site.json';
import type { SectionMeta, VideoItem } from '../types';
import { VideoCard } from './VideoCard';

interface WorkSectionProps {
  sections: SectionMeta[];
  videos: VideoItem[];
  onSelectVideo: (video: VideoItem) => void;
}

export function WorkSection({ sections, videos, onSelectVideo }: WorkSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-24 sm:space-y-32">
          {sections.map((section, secIdx) => {
            const sectionVideos = videos.filter((v) => v.section === section.id);

            return (
              <div key={section.id} id={section.id} className="scroll-mt-24">
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:mb-10 md:flex-row md:items-end"
                >
                  <div>
                    <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#00D4FF]">
                      <span>0{secIdx + 1}</span>
                      <span className="h-px w-8 bg-[#00D4FF]/60" />
                      <span>Selected Cuts</span>
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
                      {section.title}
                    </h2>
                  </div>

                  <p className="max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {section.intro}
                  </p>
                </motion.div>

                {/* Masonry/Bento grid supporting both 9:16 vertical & 16:9 horizontal without awkward cropping */}
                <div className="grid grid-flow-dense grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                  {sectionVideos.map((video, idx) => (
                    <VideoCard
                      key={video.id}
                      video={video}
                      index={idx}
                      onSelect={onSelectVideo}
                    />
                  ))}
                </div>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35 }}
                  className="mt-8 flex justify-center sm:mt-10 sm:justify-end"
                >
                  <a
                    href={siteData.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111827] px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition-all hover:border-[#00D4FF] hover:bg-[#00D4FF] hover:text-[#04101E]"
                  >
                    <span>View more work on Google Drive →</span>
                    <ArrowUpRight className="h-4 w-4 text-[#00D4FF] transition-colors group-hover:text-[#04101E]" />
                  </a>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
