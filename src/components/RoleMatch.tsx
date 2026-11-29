import { MouseEvent, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { m } from 'motion/react';
import { portfolioData, RoleId } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';

interface RoleMatchProps {
  selectedRole: RoleId;
  onChangeRole: (role: RoleId) => void;
  onUseTemplate: (template: string) => void;
}

type PathCoords = [number, number, number, number, number, number];

const TARGET_PATHS: Record<RoleId, PathCoords[]> = {
  frontend: [
    [30, 50, 35, 70, 35, 45],
    [90, 50, 90, 70, 90, 45],
    [150, 50, 145, 70, 145, 135],
  ],
  backend: [
    [30, 50, 60, 70, 60, 45],
    [90, 50, 90, 70, 90, 135],
    [150, 50, 120, 70, 120, 135],
  ],
  fullstack: [
    [30, 50, 30, 70, 30, 30],
    [90, 50, 90, 70, 90, 90],
    [150, 50, 150, 70, 150, 150],
  ],
  freelance: [
    [30, 50, 40, 70, 40, 45],
    [90, 50, 110, 70, 110, 135],
    [150, 50, 140, 70, 140, 135],
  ],
};

function buildCurve(coords: PathCoords): string {
  const [y0, cx1, cy1, cx2, cy2, y1] = coords;
  return `M 0 ${y0} C ${cx1} ${cy1}, ${cx2} ${cy2}, 120 ${y1}`;
}

export function RoleMatch({ selectedRole, onChangeRole, onUseTemplate }: RoleMatchProps) {
  const { motionLevel } = useMotionPrefs();
  const sectionRef = useRef<HTMLElement>(null);
  const [pulseKey, setPulseKey] = useState(0);
  const [tapOrigin, setTapOrigin] = useState('50% 40%');
  const [animatedPaths, setAnimatedPaths] = useState<PathCoords[]>(TARGET_PATHS[selectedRole]);
  const currentPathsRef = useRef<PathCoords[]>(TARGET_PATHS[selectedRole]);

  const current =
    portfolioData.roleOptions.find((opt) => opt.id === selectedRole) ??
    portfolioData.roleOptions[0];

  // M5: Smooth SVG path morphing (numeric interpolation over 420ms)
  useEffect(() => {
    const to = TARGET_PATHS[selectedRole];
    const from = currentPathsRef.current;

    if (motionLevel !== 'full') {
      currentPathsRef.current = to;
      setAnimatedPaths(to);
      return;
    }

    let rafId = 0;
    const duration = 420;
    const start = performance.now();

    const step = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      // ease.standard approximation
      const t = 1 - Math.pow(1 - raw, 3);
      const next: PathCoords[] = to.map((targetCoords, i) => {
        const startCoords = from[i] ?? targetCoords;
        return targetCoords.map(
          (endVal, j) => startCoords[j] + (endVal - startCoords[j]) * t
        ) as PathCoords;
      });
      currentPathsRef.current = next;
      setAnimatedPaths(next);
      if (raw < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [selectedRole, motionLevel]);

  function handleSelect(roleId: RoleId, e: MouseEvent<HTMLElement>) {
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const x = Math.round(e.clientX - rect.left);
      const y = Math.round(e.clientY - rect.top);
      if (x > 0 && y > 0) {
        setTapOrigin(`${x}px ${y}px`);
      }
    }
    setPulseKey((k) => k + 1);
    onChangeRole(roleId);
  }

  const stackWords = current.stackSentence.split(' ');

  return (
    <section
      id="cocokkan"
      ref={sectionRef}
      className="signal-section"
      data-nsd-interaction="role-match"
      aria-labelledby="cocokkan-heading"
      style={{ ['--field-color' as string]: current.signalHex }}
    >
      <div className="container">
        <h2 id="cocokkan-heading" className="signal-heading">
          Cocokkan dengan kebutuhan Anda.
        </h2>
        <p className="signal-lead">
          Pilih satu peran untuk melihat kebutuhan yang relevan dan bukti proyeknya.
        </p>

        <fieldset className="role-fieldset">
          <legend className="sr-only">Pilih kebutuhan peran</legend>
          <div className="role-grid">
            {portfolioData.roleOptions.map((option) => {
              const checked = selectedRole === option.id;
              return (
                <div
                  key={option.id}
                  className="role-radio-wrap"
                  onClick={(e) => handleSelect(option.id, e)}
                >
                  <input
                    type="radio"
                    id={`role-${option.id}`}
                    name="role-match"
                    value={option.id}
                    checked={checked}
                    onChange={() => onChangeRole(option.id)}
                  />
                  <label htmlFor={`role-${option.id}`} className="role-radio-label">
                    {/* M2: Sliding spring segment background */}
                    {checked && (
                      <m.span
                        layoutId="role-active-bg"
                        className="role-active-bg"
                        transition={
                          motionLevel === 'none'
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34, mass: 1 }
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

        {/* M3: Result field grows from tap origin */}
        <m.div
          key={pulseKey}
          className="signal-result-panel"
          aria-live="polite"
          initial={
            motionLevel === 'none'
              ? false
              : { clipPath: `circle(8% at ${tapOrigin})`, opacity: 0.75 }
          }
          animate={{ clipPath: `circle(150% at ${tapOrigin})`, opacity: 1 }}
          transition={{
            duration: motionLevel === 'none' ? 0 : 0.45,
            ease: [0.2, 0, 0, 1],
          }}
        >
          <div className="match-layout">
            <div>
              <h3 className="match-col-title">Yang Anda butuhkan</h3>
              <ul className="match-items">
                {current.needs.map((need) => (
                  <li key={need} className="match-item-box">
                    {need}
                  </li>
                ))}
              </ul>
            </div>

            {/* Vertical connector on mobile */}
            <div className="match-connectors-v" aria-hidden="true">
              <svg width="24" height="30" viewBox="0 0 24 30">
                <path d="M12 0 L12 30" stroke="currentColor" strokeWidth="1.75" fill="none" />
              </svg>
            </div>

            {/* M5 horizontal morphing connector */}
            <div className="match-connectors-h" aria-hidden="true">
              <svg className="match-svg" viewBox="0 0 120 180" preserveAspectRatio="none">
                <title>Peta hubungan kebutuhan ke bukti proyek</title>
                {animatedPaths.map((coords, i) => (
                  <path key={i} d={buildCurve(coords)} />
                ))}
              </svg>
            </div>

            <div>
              <h3 className="match-col-title">Bukti di proyek</h3>
              <ul className="match-items">
                {current.proofSummary.map((proof) => (
                  <li key={proof} className="match-item-box">
                    {proof}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="signal-footer">
            {/* Word stagger 25ms */}
            <p className="stack-running-text">
              {stackWords.map((word, idx) => (
                <m.span
                  key={`${current.id}-${idx}`}
                  style={{ display: 'inline-block', marginRight: '0.28em' }}
                  initial={motionLevel === 'full' ? { opacity: 0, y: 6 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: motionLevel === 'full' ? 0.16 : 0,
                    delay: motionLevel === 'full' ? Math.min(idx * 0.025, 0.5) : 0,
                  }}
                >
                  {word}
                </m.span>
              ))}
            </p>

            <button
              type="button"
              className="btn-primary signal-cta"
              onClick={() => onUseTemplate(current.messageTemplate)}
            >
              Tulis pesan untuk peran ini
            </button>
          </div>
        </m.div>
      </div>
    </section>
  );
}
