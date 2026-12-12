import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'play' | 'interactive'>('default');
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 450, damping: 34, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 450, damping: 34, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let lastX = -100;
    let lastY = -100;

    const updateModeAtPoint = (clientX: number, clientY: number) => {
      const target = document.elementFromPoint(clientX, clientY) as HTMLElement | null;
      if (!target) {
        setMode('default');
        return;
      }
      if (target.closest('[data-cursor="play"]')) {
        setMode('play');
      } else if (target.closest('a, button, input, textarea, select, [role="button"]')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const onMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      rawX.set(lastX);
      rawY.set(lastY);
      if (!visible) setVisible(true);
      updateModeAtPoint(lastX, lastY);
    };

    const onScroll = () => {
      if (lastX >= 0 && lastY >= 0) {
        updateModeAtPoint(lastX, lastY);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY, visible]);

  if (!enabled || !visible) return null;

  const isPlay = mode === 'play';
  const isInteractive = mode === 'interactive';

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2 select-none"
      style={{ x, y }}
    >
      <motion.div
        animate={{
          width: isPlay ? 76 : isInteractive ? 34 : 14,
          height: isPlay ? 76 : isInteractive ? 34 : 14,
          backgroundColor: isPlay ? '#00D4FF' : isInteractive ? 'rgba(0, 212, 255, 0.16)' : 'rgba(248, 250, 252, 0.9)',
          borderColor: isPlay ? '#00D4FF' : isInteractive ? '#00D4FF' : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="flex items-center justify-center rounded-full border shadow-[0_0_24px_rgba(0,212,255,0.35)] backdrop-blur-xs"
      >
        {isPlay && (
          <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#04101E]">
            PLAY
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
