import { MouseEvent, ReactNode, useState } from 'react';
import { m } from 'motion/react';
import { useMotionPrefs } from './MotionProvider';

/** M6: Section heading revealed per word from mask (60ms stagger) with real word spaces */
export function SectionHeading({ id, text }: { id: string; text: string }) {
  const { motionLevel } = useMotionPrefs();
  const words = text.split(' ');
  const isFull = motionLevel === 'full';
  const canReveal = motionLevel !== 'none';

  return (
    <h2 id={id} className="section-heading">
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          {idx > 0 && ' '}
          <span className="word-mask">
            <m.span
              className="word-inner"
              initial={canReveal ? { y: '105%' } : false}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: canReveal ? (isFull ? 0.5 : 0.24) : 0,
                delay: isFull ? Math.min(idx * 0.06, 0.5) : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </m.span>
          </span>
        </span>
      ))}
    </h2>
  );
}

/** M7: Divider line drawn from left to right (scaleX 0 -> 1, 600ms, once) */
export function DrawnRule() {
  const { motionLevel } = useMotionPrefs();
  const canAnimate = motionLevel !== 'none';

  return (
    <m.div
      className="drawn-rule"
      aria-hidden="true"
      initial={canAnimate ? { scaleX: 0 } : false}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: canAnimate ? 0.6 : 0, ease: [0.2, 0, 0, 1] }}
    />
  );
}

/** M9: Primary button with soft spring magnetic pull (<= 8px, pointer: fine, full mode) */
export function MagneticButton({
  children,
  className = 'btn-primary',
  type = 'button',
  disabled = false,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
}) {
  const { motionLevel, supportsFinePointer } = useMotionPrefs();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const active = motionLevel === 'full' && supportsFinePointer && !disabled;

  function onMove(e: MouseEvent<HTMLButtonElement>) {
    if (!active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 8;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 6;
    setOffset({
      x: Math.max(-8, Math.min(8, dx)),
      y: Math.max(-6, Math.min(6, dy)),
    });
  }

  function onLeave() {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  }

  return (
    <m.button
      type={type}
      className={className}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={active ? { x: offset.x, y: offset.y } : undefined}
      transition={{ type: 'spring', stiffness: 180, damping: 24 }}
    >
      {children}
    </m.button>
  );
}
