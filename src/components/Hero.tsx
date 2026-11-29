import { useState } from 'react';
import { m } from 'motion/react';
import { portfolioData, RoleId } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';
import { ParticleField } from './ParticleField';
import { RoleMatch } from './RoleMatch';

interface HeroProps {
  selectedRole: RoleId | null;
  onSelectRole: (role: RoleId) => void;
  onWriteMessage: (template: string) => void;
}

export function Hero({ selectedRole, onSelectRole, onWriteMessage }: HeroProps) {
  const { motionLevel } = useMotionPrefs();
  const [attractor, setAttractor] = useState<{ x: number; y: number; pulseId: number } | null>(null);
  const isFull = motionLevel === 'full';
  const canAnimate = motionLevel !== 'none';

  function handleRoleChoice(role: RoleId, coords?: { x: number; y: number }) {
    if (coords) {
      setAttractor({ x: coords.x, y: coords.y, pulseId: Date.now() });
    }
    onSelectRole(role);
  }

  return (
    <section id="top" className="hero-section">
      {/* M2: 24-40 particle canvas behind text */}
      <ParticleField attractor={attractor} />

      <div className="container hero-inner">
        <div className="hero-split">
          <div className="hero-text-col">
            <p className="hero-kicker">
              {portfolioData.profile.major} · {portfolioData.profile.university}
            </p>

            {/* M1: Custom display typography (Syne) rising from mask */}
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
              <p className="hero-status" data-nsd-proposed="true">
                {portfolioData.profile.statusProposal}
              </p>
            </div>
          </div>

          {/* Editorial Portrait Frame beside custom display typography */}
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

        <RoleMatch
          selectedRole={selectedRole}
          onSelectRole={handleRoleChoice}
          onWriteMessage={onWriteMessage}
        />
      </div>
    </section>
  );
}
