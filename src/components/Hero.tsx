import { Download, Github, MapPin } from 'lucide-react';
import { m } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { ParticleField } from './ParticleField';
import { DrawnRule } from './AnimatedMotionPrimitives';

export function Hero() {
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
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  {portfolioData.profile.nameLine1}
                </m.span>
              </span>
              <span className="name-mask">
                <m.span
                  className="name-line"
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 0.7,
                    delay: 0.09,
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
              <p className="hero-bio hero-bio-extended">{portfolioData.profile.bioExtended}</p>
            </div>
          </div>

          <m.figure
            className="hero-portrait-frame"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            transition={{
              duration: 0.75,
              delay: 0.12,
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
              <span className="caption-icon-item">
                <MapPin size={14} aria-hidden="true" />
                <span>Bandung, Indonesia</span>
              </span>
              <a
                href={portfolioData.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="caption-icon-item caption-link"
                aria-label="Buka GitHub @azbytex"
              >
                <Github size={14} aria-hidden="true" />
                <span>@{portfolioData.profile.handle}</span>
              </a>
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
