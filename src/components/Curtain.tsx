import { ReactNode, useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { useMotionPrefs } from './MotionProvider';

/**
 * M5: Tirai putih (bagian Proyek menutup bagian hitam dari bawah lewat clip-path terhubung gulir).
 * Pada lite/none berubah menjadi pergantian bagian biasa.
 */
export function Curtain({ children }: { children: ReactNode }) {
  const { motionLevel } = useMotionPrefs();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 36%'],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(14% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']
  );

  return (
    <m.div
      ref={ref}
      data-surface="paper"
      className="curtain-section"
      style={motionLevel === 'full' ? { clipPath } : undefined}
    >
      {children}
    </m.div>
  );
}

