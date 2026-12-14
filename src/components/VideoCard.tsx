import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { VideoItem } from '../types';

interface VideoCardProps {
  video: VideoItem;
  index: number;
  onSelect: (video: VideoItem) => void;
}

export function VideoCard({ video, index, onSelect }: VideoCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();

  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isHovered && isNearViewport) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
      if (vid.readyState > 0) {
        vid.currentTime = 0;
      }
      setPreviewReady(false);
    }
  }, [isHovered, isNearViewport]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: +(py * -6).toFixed(2),
      rotateY: +(px * 6).toFixed(2),
    });
  };

  const resetPointer = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const aspectClass =
    video.orientation === 'horizontal'
      ? 'col-span-2 aspect-video'
      : video.orientation === 'square'
        ? 'aspect-square'
        : 'aspect-[9/16]';

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(video)}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setIsHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      data-cursor="play"
      aria-label={video.title}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: Math.min((index % 4) * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={
        prefersReduced
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: isHovered ? 'transform 120ms ease-out' : 'transform 380ms ease-out',
            }
      }
      className={`group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111827] p-0 text-left shadow-lg transition-colors duration-300 hover:border-[#00D4FF]/70 hover:shadow-[0_14px_40px_rgba(0,212,255,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] ${aspectClass}`}
    >
      {isNearViewport ? (
        <img
          src={video.poster}
          alt={video.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="h-full w-full bg-[#131A29]" />
      )}

      {isNearViewport && isHovered && (
        <video
          ref={videoRef}
          src={video.preview}
          muted
          loop
          playsInline
          preload="none"
          controlsList="nodownload"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()}
          aria-hidden="true"
          onPlaying={() => setPreviewReady(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            previewReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 transition-all duration-300 group-hover:ring-[#00D4FF]/40"
      />
    </motion.button>
  );
}
