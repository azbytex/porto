import { MouseEvent } from 'react';
import { Check } from 'lucide-react';
import { m } from 'motion/react';
import { portfolioData, RoleId } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';
import { DrawnRule, MagneticButton } from './AnimatedMotionPrimitives';

interface RoleMatchProps {
  selectedRole: RoleId | null;
  onSelectRole: (role: RoleId, coords?: { x: number; y: number }) => void;
  onWriteMessage: (template: string) => void;
}

export function RoleMatch({ selectedRole, onSelectRole, onWriteMessage }: RoleMatchProps) {
  const { motionLevel } = useMotionPrefs();
  const canAnimate = motionLevel !== 'none';

  const activeOption = selectedRole
    ? portfolioData.roleOptions.find((opt) => opt.id === selectedRole) ?? null
    : null;

  function handleSegmentClick(roleId: RoleId, e: MouseEvent<HTMLElement>) {
    const section = e.currentTarget.closest('.hero-section');
    if (section) {
      const sRect = section.getBoundingClientRect();
      const bRect = e.currentTarget.getBoundingClientRect();
      onSelectRole(roleId, {
        x: bRect.left - sRect.left + bRect.width / 2,
        y: bRect.top - sRect.top + bRect.height / 2,
      });
    } else {
      onSelectRole(roleId);
    }
  }

  return (
    <div className="role-block" data-nsd-interaction="role-match">
      <DrawnRule />

      <fieldset className="role-fieldset">
        <legend className="role-legend">Saya mencari…</legend>
        <div className="role-grid">
          {portfolioData.roleOptions.map((option) => {
            const checked = selectedRole === option.id;
            return (
              <div
                key={option.id}
                className="role-item"
                onClick={(e) => handleSegmentClick(option.id, e)}
              >
                <input
                  type="radio"
                  id={`role-${option.id}`}
                  name="role-need"
                  value={option.id}
                  checked={checked}
                  onChange={() => onSelectRole(option.id)}
                />
                <label htmlFor={`role-${option.id}`} className="role-label">
                  {/* M3: Sliding & width-adapting indicator */}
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
            <MagneticButton onClick={() => onWriteMessage(activeOption.messageTemplate)}>
              Tulis pesan untuk peran ini
            </MagneticButton>
          </>
        ) : (
          <p className="role-proof">
            Pilih kebutuhan di atas untuk menaikkan proyek yang paling relevan.
          </p>
        )}
      </div>
    </div>
  );
}

