import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, MapPin, Play } from 'lucide-react';
import siteData from '../data/site.json';
import type { VideoItem } from '../types';

interface HeroProps {
  heroVideo: VideoItem;
  heroBg?: {
    src: string;
    poster: string;
  };
  onWatchShowreel: (video: VideoItem) => void;
}

export function Hero({ heroVideo, heroBg, onWatchShowreel }: HeroProps) {
  const prefersReduced = useReducedMotion();

  const words = siteData.person.name.toUpperCase().split(' ');
  const bgSrc = heroBg?.src ?? '/videos/hero-bg.mp4';
  const bgPoster = heroBg?.poster ?? '/posters/hero-bg.webp';

  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#080D1A] pb-16 pt-28 sm:min-h-screen sm:pb-20 sm:pt-32"
    >
      {/* Background Video — Smooth continuous Badam & Rose Milk edit */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          src={bgSrc}
          poster={bgPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          controlsList="nodownload"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()}
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover opacity-55 brightness-75 saturate-110"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_38%,rgba(0,212,255,0.18),transparent_48%),linear-gradient(180deg,rgba(8,13,26,0.72)_0%,rgba(8,13,26,0.52)_45%,rgba(8,13,26,0.98)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080D1A]/95 via-[#080D1A]/65 to-transparent"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-[#0B1221]/75 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#00D4FF]" />
              Available for Projects
            </span>
            <span className="text-white/20">•</span>
            <span className="inline-flex items-center gap-1 text-xs text-[#CBD5E1]">
              <MapPin className="h-3.5 w-3.5 text-[#00D4FF]" />
              {siteData.person.location}
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.4rem,8.5vw,5.75rem)] font-bold leading-[0.98] tracking-tight text-[#F8FAFC]">
            {words.map((word, idx) => (
              <span key={word + idx} className="mr-3 inline-block overflow-hidden align-bottom sm:mr-4">
                <motion.span
                  className="inline-block"
                  initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.08 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {idx === words.length - 1 ? (
                    <span className="text-[#00D4FF]">{word}</span>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-lg font-semibold tracking-wide text-[#E2E8F0] sm:mt-6 sm:text-2xl md:text-3xl"
          >
            {siteData.person.title}
          </motion.p>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base"
          >
            Brand reels, high-retention ads, AI-generated commercials with Google Flow &amp; Higgsfield,
            and automated editing pipelines powered by Claude &amp; Antigravity.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10"
          >
            <button
              type="button"
              onClick={() => onWatchShowreel(heroVideo)}
              data-cursor="play"
              className="group inline-flex items-center gap-3 rounded-full bg-[#00D4FF] px-7 py-3.5 text-sm font-bold tracking-wide text-[#04101E] shadow-[0_0_30px_rgba(0,212,255,0.35)] transition-all hover:scale-[1.02] hover:bg-[#33DFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
            >
              <Play className="h-4 w-4 fill-[#04101E] transition-transform group-hover:scale-110" />
              Watch Showreel
            </button>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all hover:border-[#00D4FF]/70 hover:bg-white/10"
            >
              Hire Me
              <ArrowDownRight className="h-4 w-4 text-[#00D4FF] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom studio framing line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
    </section>
  );
}
