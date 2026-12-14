import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { VideoItem } from '../types';

interface VideoLightboxProps {
  video: VideoItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

export function VideoLightbox({
  video,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: VideoLightboxProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!video) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [video, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close video player"
            className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#F8FAFC] transition-colors hover:border-[#00D4FF] hover:bg-[#00D4FF] hover:text-[#04101E] sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous arrow */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous video"
              className="absolute left-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#F8FAFC] transition-colors hover:border-[#00D4FF] hover:bg-[#00D4FF] hover:text-[#04101E] sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Pure video container — NO title, description, tools, score, or download */}
          <motion.div
            key={video.id}
            initial={prefersReduced ? false : { scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReduced ? undefined : { scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
            className="relative flex max-h-[90vh] max-w-[92vw] select-none items-center justify-center"
          >
            <video
              key={video.src}
              src={video.src}
              poster={video.poster}
              controls
              controlsList="nodownload noremoteplayback"
              disablePictureInPicture
              autoPlay
              playsInline
              onContextMenu={(e) => e.preventDefault()}
              className={
                video.orientation === 'horizontal'
                  ? 'max-h-[86vh] w-auto max-w-[88vw] rounded-2xl bg-black shadow-2xl outline-none'
                  : 'h-[84vh] max-h-[88vh] w-auto max-w-[82vw] rounded-2xl bg-black shadow-2xl outline-none'
              }
            />
          </motion.div>

          {/* Next arrow */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next video"
              className="absolute right-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#F8FAFC] transition-colors hover:border-[#00D4FF] hover:bg-[#00D4FF] hover:text-[#04101E] sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
