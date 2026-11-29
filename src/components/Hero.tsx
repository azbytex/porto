import { Check } from 'lucide-react';
import { m } from 'motion/react';
import { portfolioData, RoleId } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';

interface HeroProps {
  selectedRole: RoleId | null;
  onSelectRole: (role: RoleId) => void;
  onWriteMessage: (template: string) => void;
}

export function Hero({ selectedRole, onSelectRole, onWriteMessage }: HeroProps) {
  const { motionLevel } = useMotionPrefs();
  const isFull = motionLevel === 'full';
  const canAnimate = motionLevel !== 'none';

  const activeOption = selectedRole
    ? portfolioData.roleOptions.find((opt) => opt.id === selectedRole) ?? null
    : null;

  return (
    <section id="top" className="hero-section">
      <div className="container hero-inner">
        {/* M1: Name rises per line from overflow: clip mask (600ms, 80ms stagger) */}
        <h1 className="hero-name">
          <span className="name-mask">
            <m.span
              className="name-line"
              initial={isFull ? { y: '100%' } : false}
              animate={{ y: '0%' }}
              transition={{ duration: isFull ? 0.6 : 0, ease: [0.16, 1, 0.3, 1] }}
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
                duration: isFull ? 0.6 : 0,
                delay: isFull ? 0.08 : 0,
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

        {/* Pemilih kebutuhan (Section 3.1 & 3.2) */}
        <div className="role-block" data-nsd-interaction="role-match">
          <fieldset className="role-fieldset">
            <legend className="role-legend">Saya mencari…</legend>
            <div className="role-grid">
              {portfolioData.roleOptions.map((option) => {
                const checked = selectedRole === option.id;
                return (
                  <div key={option.id} className="role-item">
                    <input
                      type="radio"
                      id={`role-${option.id}`}
                      name="role-need"
                      value={option.id}
                      checked={checked}
                      onChange={() => onSelectRole(option.id)}
                    />
                    <label htmlFor={`role-${option.id}`} className="role-label">
                      {/* M2: Sliding segment indicator */}
                      {checked && (
                        <m.span
                          layoutId="role-segment-bg"
                          className="role-active-bg"
                          transition={
                            canAnimate
                              ? { type: 'spring', stiffness: 420, damping: 34 }
                              : { duration: 0 }
                          }
                        />
                      )}
                      <span>{option.label}</span>
                      {checked && <Check size={16} aria-hidden="true" />}
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          <div className="role-result" aria-live="polite">
            {activeOption ? (
              <>
                <p className="role-proof">{activeOption.proofSentence}</p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onWriteMessage(activeOption.messageTemplate)}
                >
                  Tulis pesan untuk peran ini
                </button>
              </>
            ) : (
              <p className="role-proof">
                Pilih satu kebutuhan di atas untuk menyorot proyek yang paling relevan.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
