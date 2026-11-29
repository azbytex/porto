import { Download } from 'lucide-react';
import { m } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';
import { ParticleField } from './ParticleField';
import { DrawnRule } from './AnimatedMotionPrimitives';

export function Hero() {
  const { motionLevel } = useMotionPrefs();
  const isFull = motionLevel === 'full';
  const canAnimate = motionLevel !== 'none';

  return (
    <section id="top" className="hero-section">
      <ParticleField attractor={null} />

      <div className="container hero-inner">
        <div className="hero-split">
          <div className="hero-text-col">
            <p className="hero-kicker">
              {portfolioData.profile.major} · {portfolioData.profile.university}
            </p>

            <h1 className="hero-name">
              <span className="name-mask">
                <m.span
                  className="name-line"
                  initial={isFull ? { y: '100%' } : false}
                  animate={{ y: '0%' }}
                  transition={{ duration: isFull ? 0.7 : 0, ease: [0.16, 1, 0.3, 1] }}
                >
                  {portfolioData.profile.nameLine1}
                </m.span>
              </span>
              <span className="name-mask">
                <m.span
                  className="name-line"
                  initial={isFull ? { y: '100%' } : false}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: isFull ? 0.7 : 0,
                    delay: isFull ? 0.09 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {portfolioData.profile.nameLine2}
                </m.span>
              </span>
            </h1>

            <div className="hero-copy">
              <p className="hero-pitch">{portfolioData.profile.pitch}</p>
              <p className="hero-bio">{portfolioData.profile.bio}</p>
              <p className="hero-bio">{portfolioData.profile.bioExtended}</p>
            </div>
          </div>

          <m.figure
            className="hero-portrait-frame"
            initial={
              canAnimate
                ? { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 }
                : false
            }
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            transition={{
              duration: isFull ? 0.75 : canAnimate ? 0.3 : 0,
              delay: isFull ? 0.12 : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="hero-portrait-media">
              <img
                src="/azka-photo.jpg"
                alt="Azka Marta Viqar di Bandung"
                className="hero-portrait-img"
                loading="eager"
                decoding="async"
              />
            </div>
            <figcaption className="hero-portrait-caption">
              <span>{portfolioData.profile.location}</span>
              <span>@{portfolioData.profile.handle}</span>
            </figcaption>
          </m.figure>
        </div>

        <div className="hero-cta-bar">
          <DrawnRule />
          <div className="hero-cta-actions">
            <a
              href={portfolioData.profile.cvPath}
              download={portfolioData.profile.cvDownloadName}
              className="btn-primary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a href="#proyek" className="btn-text">
              Lihat proyek
            </a>
            <a href="#kontak" className="btn-text">
              Hubungi saya
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
