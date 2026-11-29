import { m, useScroll, useTransform } from 'motion/react';
import { useMotionPrefs } from './MotionProvider';

/**
 * M4: Satu bidang latar tetap yang berubah bentuk antar bagian (8 titik polygon sama).
 * Aktif hanya pada motionLevel === 'full'.
 */
export function FieldLayer() {
  const { motionLevel } = useMotionPrefs();
  const { scrollYProgress } = useScroll();

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.28, 0.62, 1],
    [
      'polygon(0% 0%, 50% 0%, 100% 0%, 100% 50%, 100% 100%, 50% 100%, 0% 100%, 0% 50%)',
      'polygon(0% 6%, 50% 0%, 100% 6%, 98% 50%, 100% 94%, 50% 100%, 0% 94%, 2% 50%)',
      'polygon(14% 12%, 50% 4%, 86% 12%, 94% 50%, 86% 88%, 50% 96%, 14% 88%, 6% 50%)',
      'polygon(0% 0%, 50% 0%, 100% 0%, 100% 50%, 100% 100%, 50% 100%, 0% 100%, 0% 50%)',
    ]
  );

  if (motionLevel !== 'full') {
    return null;
  }

  return <m.div className="field-layer" aria-hidden="true" style={{ clipPath }} />;
}

