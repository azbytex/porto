import { ReactNode, useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { useMotionPrefs } from './MotionProvider';

/**
 * M5: Tirai bagian Proyek yang terhubung gulir pada perangkat pointer halus (desktop).
 * Pada perangkat sentuh/HP tetap statis agar scroll tetap 60fps tanpa repaint lag.
 */
export function Curtain({ children }: { children: ReactNode }) {
  const { supportsFinePointer } = useMotionPrefs();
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
      style={supportsFinePointer ? { clipPath } : undefined}
    >
      {children}
    </m.div>
  );
}
