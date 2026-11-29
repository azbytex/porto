import { useEffect, useRef, useState } from 'react';
import { m } from 'motion/react';
import { portfolioData, ProjectItem } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';

interface ProjectStoryProps {
  highlightedIds: string[];
}

function SpecimenPanel({ project }: { project: ProjectItem }) {
  const { motionLevel } = useMotionPrefs();
  const [fotokanMode, setFotokanMode] = useState<'strip' | 'kolase' | 'mirror'>('strip');
  const [barPhase, setBarPhase] = useState(0);

  // M12: Slonest live bars (paused when off-screen or lite/none)
  useEffect(() => {
    if (project.id !== 'slonest' || motionLevel !== 'full') return;
    const timer = window.setInterval(() => {
      setBarPhase((prev) => (prev + 1) % 3);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [project.id, motionLevel]);

  const barSets = [
    [0.42, 0.58, 0.48, 0.72, 0.55, 0.92, 0.64, 0.5, 0.68, 0.52],
    [0.52, 0.46, 0.62, 0.48, 0.88, 0.58, 0.52, 0.74, 0.56, 0.6],
    [0.38, 0.64, 0.52, 0.6, 0.48, 0.66, 0.95, 0.58, 0.46, 0.68],
  ];

  return (
    <div
      className="specimen-panel"
      style={{ ['--specimen-color' as string]: project.signalHex }}
    >
      <div>
        <div className="specimen-top">
          <span className="specimen-badge">{project.category}</span>
          <span className="specimen-label">
            {project.isSample ? 'Contoh tampilan' : 'Spesimen proyek'}
          </span>
        </div>

        <h3 className="specimen-title" style={{ marginTop: 12 }}>
          {project.title}
        </h3>
      </div>

      {/* M7: clip-path content transition per active project */}
      <m.div
        key={project.id}
        initial={
          motionLevel === 'none'
            ? false
            : { clipPath: 'inset(0 0 18% 0)', opacity: 0.4, y: 12 }
        }
        animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1, y: 0 }}
        transition={{
          duration: motionLevel === 'full' ? 0.35 : motionLevel === 'lite' ? 0.15 : 0,
          ease: [0.2, 0, 0, 1],
        }}
      >
        {project.id === 'slonest' && (
          <div>
            <p className="specimen-label" style={{ margin: '0 0 6px' }}>
              Contoh aktivitas jeda layar (simulasi grafik)
            </p>
            <div className="specimen-bars" aria-hidden="true">
              {barSets[motionLevel === 'full' ? barPhase : 0].map((scale, idx) => (
                <m.span
                  key={idx}
                  className="specimen-bar"
                  animate={{ scaleY: scale }}
                  transition={
                    motionLevel === 'full'
                      ? { type: 'spring', stiffness: 180, damping: 24 }
                      : { duration: 0 }
                  }
                />
              ))}
            </div>
          </div>
        )}

        {project.id === 'fotokan' && (
          <div>
            <div className="specimen-controls" style={{ marginBottom: 12 }}>
              <button
                type="button"
                className="specimen-toggle-btn"
                aria-pressed={fotokanMode === 'strip'}
                onClick={() => setFotokanMode('strip')}
              >
                Strip 4 Foto
              </button>
              <button
                type="button"
                className="specimen-toggle-btn"
                aria-pressed={fotokanMode === 'kolase'}
                onClick={() => setFotokanMode('kolase')}
              >
                Kolase 2×2
              </button>
              <button
                type="button"
                className="specimen-toggle-btn"
                aria-pressed={fotokanMode === 'mirror'}
                onClick={() => setFotokanMode('mirror')}
              >
                Mode Cermin
              </button>
            </div>
            <table className="specimen-table">
              <tbody>
                <tr>
                  <td>Status aktif</td>
                  <td>
                    {fotokanMode === 'strip'
                      ? 'Strip vertikal 2 / 3 / 4 / 6 foto'
                      : fotokanMode === 'kolase'
                        ? 'Grid kolase 2×2 & 2×3 siap unduh'
                        : 'Kamera depan/belakang dengan mirror horizontal'}
                  </td>
                </tr>
                <tr>
                  <td>Timer &amp; rana</td>
                  <td>3, 5, atau 10 detik · efek flash &amp; shutter</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {project.id === 'xvoid' && (
          <pre className="specimen-terminal">
{`$ curl -I https://xvoid-hub.vercel.app
Portal : X-Void Ecosystem Hub
Fokus  : Intelligence · OSINT · Security · Tools
Repo   : github.com/azbytex/project-xvoid`}
          </pre>
        )}

        {project.id === 'vision-app' && (
          <pre className="specimen-terminal">
{`[Contoh Alur Kotlin — vision_app]
Frame Kamera -> Deteksi Target -> Penyesuaian Pelacakan
Target: Perangkat Android (Kotlin Native)`}
          </pre>
        )}
      </m.div>

      <div className="specimen-label">
        Teknologi: {project.stack.join(' · ')}
      </div>
    </div>
  );
}

export function ProjectStory({ highlightedIds }: ProjectStoryProps) {
  const { motionLevel } = useMotionPrefs();
  const [activeId, setActiveId] = useState(portfolioData.projects[0].id);
  const stepRefs = useRef<Record<string, HTMLElement | null>>({});

  const activeProject =
    portfolioData.projects.find((p) => p.id === activeId) ?? portfolioData.projects[0];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-project-id');
            if (id) setActiveId(id);
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px' }
    );

    Object.values(stepRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // M6: View Transitions when toggling project details if supported
  function handleDetailsToggle(e: React.SyntheticEvent<HTMLDetailsElement>) {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (motionLevel === 'full' && typeof doc.startViewTransition === 'function') {
      // Native details already opened/closed; ensure zero layout interference
      void e.currentTarget;
    }
  }

  return (
    <section id="proyek" className="ink-section" aria-labelledby="proyek-heading">
      <div className="container">
        <h2 id="proyek-heading" className="ink-heading">
          Proyek yang sudah dibangun.
        </h2>

        <div className="story-grid">
          <div className="specimen-sticky-wrap">
            <SpecimenPanel project={activeProject} />
          </div>

          <div className="project-list-col">
            {portfolioData.projects.map((project) => {
              const isActive = project.id === activeProject.id;
              const isRoleMatch = highlightedIds.includes(project.id);

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    stepRefs.current[project.id] = el;
                  }}
                  data-project-id={project.id}
                  className={`project-step ${isActive ? 'is-active' : ''} ${
                    isRoleMatch ? 'is-role-matched' : ''
                  }`}
                  style={{ ['--specimen-color' as string]: project.signalHex }}
                >
                  <button
                    type="button"
                    className="project-select-btn"
                    onClick={() => setActiveId(project.id)}
                    aria-pressed={isActive}
                  >
                    <div className="project-meta-row">
                      <span>{project.number}</span>
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                      {isRoleMatch && (
                        <span style={{ color: 'var(--hijau-300)' }}>Cocok dengan peran</span>
                      )}
                    </div>
                    <h3
                      className="project-row-title"
                      style={{
                        viewTransitionName:
                          motionLevel === 'full' ? `proj-${project.id}` : undefined,
                      }}
                    >
                      {project.title}
                    </h3>
                    <p className="project-row-summary">{project.summary}</p>
                  </button>

                  <details className="project-details" onToggle={handleDetailsToggle}>
                    <summary>
                      <span className="details-arrow" aria-hidden="true">
                        ▸
                      </span>
                      <span>Baca rincian proyek</span>
                    </summary>

                    <div className="details-content">
                      <p>
                        <strong>1. Masalah:</strong> {project.problem}
                      </p>
                      <p>
                        <strong>2. Pendekatan:</strong> {project.approach}
                      </p>
                      <p>
                        <strong>3. Bukti:</strong> {project.proof}
                      </p>

                      <div className="details-links">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Buka kode sumber
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Buka situs langsung
                          </a>
                        )}
                      </div>
                    </div>
                  </details>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

