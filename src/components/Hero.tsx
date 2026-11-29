import { useEffect, useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';

export function Hero() {
  const { motionLevel, supportsFinePointer } = useMotionPrefs();
  const heroRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // M1: Poster name subtly scales & translates toward navbar brand on scroll
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  // Pointer wght 600->700 on fine pointer + full motion (throttled rAF)
  useEffect(() => {
    if (motionLevel !== 'full' || !supportsFinePointer) return;
    const heading = nameRef.current;
    if (!heading) return;

    let rafId = 0;
    const onMove = (e: PointerEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const rect = heading.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
        const wght = Math.round(600 + ratio * 100);
        heading.style.setProperty('--poster-wght', String(wght));
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [motionLevel, supportsFinePointer]);

  const animateFull = motionLevel === 'full';
  const animateReveal = motionLevel !== 'none';

  return (
    <section id="top" ref={heroRef} className="hero-section">
      <div className="container">
        <m.h1
          ref={nameRef}
          className="poster-name"
          style={
            animateFull
              ? { scale: nameScale, y: nameY, transformOrigin: 'left top' }
              : undefined
          }
        >
          {/* Default 2 lines */}
          <span className="poster-merged-line">
            <span className="poster-line-mask">
              <m.span
                className="poster-line-inner"
                style={{ fontVariationSettings: '"wght" var(--poster-wght, 700)' }}
                initial={animateReveal ? { y: '110%' } : false}
                animate={{ y: '0%' }}
                transition={{
                  duration: animateFull ? 0.7 : 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {portfolioData.profile.posterLine1}
              </m.span>
            </span>
            <span className="poster-line-mask">
              <m.span
                className="poster-line-inner"
                style={{ fontVariationSettings: '"wght" var(--poster-wght, 700)' }}
                initial={animateReveal ? { y: '110%' } : false}
                animate={{ y: '0%' }}
                transition={{
                  duration: animateFull ? 0.7 : 0.28,
                  delay: animateFull ? 0.09 : 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {portfolioData.profile.posterLine2}
              </m.span>
            </span>
          </span>

          {/* Narrow screen (<380px) 3-line fallback to guarantee zero overflow */}
          <span className="poster-split-small" aria-hidden="true">
            <span className="poster-line-mask">
              <span className="poster-line-inner">AZKA</span>
            </span>
            <span className="poster-line-mask">
              <span className="poster-line-inner">MARTA</span>
            </span>
            <span className="poster-line-mask">
              <span className="poster-line-inner">VIQAR</span>
            </span>
          </span>
        </m.h1>

        <div className="hero-grid">
          <m.div
            className="hero-copy"
            initial={animateReveal ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: animateReveal ? 0.45 : 0,
              delay: animateFull ? 0.16 : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <p className="hero-pitch">{portfolioData.profile.pitch}</p>
            <p className="hero-bio">{portfolioData.profile.bio}</p>
            <p className="hero-status" data-nsd-proposed="true">
              {portfolioData.profile.statusProposal}
            </p>

            <div className="hero-actions">
              <a href="#cocokkan" className="btn-primary">
                Saya sedang mencari…
              </a>
              <a href="#proyek" className="btn-text">
                Lihat proyek
              </a>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
