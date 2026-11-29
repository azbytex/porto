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
        {/* M1: Name lines rise from overflow: clip mask (700ms, 90ms stagger) */}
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

        <RoleMatch
          selectedRole={selectedRole}
          onSelectRole={handleRoleChoice}
          onWriteMessage={onWriteMessage}
        />
      </div>
    </section>
  );
}
