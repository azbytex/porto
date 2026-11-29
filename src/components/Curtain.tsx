import { ReactNode, useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { useMotionPrefs } from './MotionProvider';

/**
 * M5: Tirai bagian Proyek yang terhubung gulir.
 * - Pada mode Mix (default): tirai gelap menutup Hero putih.
 * - Pada mode Terang/Gelap: permukaan selaras dengan tema aktif.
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
    ['inset(12% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']
  );

  return (
    <m.div
      ref={ref}
      data-surface="curtain"
      className="curtain-section"
      style={motionLevel === 'full' ? { clipPath } : undefined}
    >
      {children}
    </m.div>
  );
}
