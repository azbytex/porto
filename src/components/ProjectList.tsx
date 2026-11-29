import { useMemo } from 'react';
import { m } from 'motion/react';
import { portfolioData, ProjectItem, RoleId } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';

interface ProjectListProps {
  selectedRole: RoleId | null;
}

function ProjectSpecimen({ project }: { project: ProjectItem }) {
  if (project.id === 'slonest') {
    const sampleBars = [34, 52, 44, 68, 56, 74, 62, 78];
    return (
      <div className="specimen-panel">
        <p className="specimen-caption">Contoh tampilan — aktivitas jeda layar (contoh)</p>
        <div className="specimen-bars" aria-hidden="true">
          {sampleBars.map((height, idx) => (
            <span key={idx} className="specimen-bar" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'fotokan') {
    return (
      <div className="specimen-panel">
        <p className="specimen-caption">Contoh opsi sesi — Fotokan</p>
        <div className="specimen-rows">
          <div className="specimen-row-item">
            <span>Kamera</span>
            <span>Depan / Belakang / Cermin</span>
          </div>
          <div className="specimen-row-item">
            <span>Timer</span>
            <span>3, 5, 10 detik</span>
          </div>
          <div className="specimen-row-item">
            <span>Layout</span>
            <span>Strip 2–6 · Kolase 2×2</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'xvoid') {
    return (
      <div className="specimen-panel">
        <p className="specimen-caption">Portal aktif — xvoid-hub.vercel.app</p>
        <pre className="specimen-terminal">
{`Platform : X-Void Web Hub
Fokus    : Intelligence · OSINT · Security`}
        </pre>
      </div>
    );
  }

  return (
    <div className="specimen-panel">
      <p className="specimen-caption">Contoh alur — Kotlin Camera Tracking</p>
      <pre className="specimen-terminal">
{`Frame Kamera -> Deteksi Target -> Pelacakan
Platform: Android (Kotlin)`}
      </pre>
    </div>
  );
}

export function ProjectList({ selectedRole }: ProjectListProps) {
  const { motionLevel } = useMotionPrefs();

  const activeOption = selectedRole
    ? portfolioData.roleOptions.find((opt) => opt.id === selectedRole) ?? null
    : null;

  const topIds: readonly string[] = activeOption?.topProjectIds ?? [];

  // M3: Reorder matching 2 projects to top of the list
  const orderedProjects = useMemo(() => {
    if (!activeOption) return portfolioData.projects;
    const priorityMap = new Map<string, number>();
    activeOption.topProjectIds.forEach((id, idx) => priorityMap.set(id, idx));

    return [...portfolioData.projects].sort((a, b) => {
      const aRank = priorityMap.has(a.id) ? priorityMap.get(a.id)! : 99;
      const bRank = priorityMap.has(b.id) ? priorityMap.get(b.id)! : 99;
      if (aRank !== bRank) return aRank - bRank;
      return Number(a.number) - Number(b.number);
    });
  }, [activeOption]);

  const canReveal = motionLevel !== 'none';
  const useFlip = motionLevel === 'full';

  return (
    <m.section
      id="proyek"
      className="page-section"
      aria-labelledby="proyek-heading"
      initial={canReveal ? { opacity: 0, y: 12 } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: canReveal ? 0.4 : 0, ease: [0.2, 0, 0, 1] }}
    >
      <div className="container">
        <h2 id="proyek-heading" className="section-heading">
          Proyek yang sudah dibangun.
        </h2>

        <div className="project-list">
          {orderedProjects.map((project, index) => {
            const isRelevant = topIds.includes(project.id);

            return (
              <m.details
                key={project.id}
                layout={useFlip ? 'position' : false}
                transition={
                  useFlip
                    ? { duration: 0.45, ease: [0.2, 0, 0, 1] }
                    : { duration: 0 }
                }
                className={`project-row ${isRelevant ? 'is-relevant' : ''}`}
                initial={motionLevel === 'full' ? { opacity: 0, y: 12 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                data-order-index={index}
              >
                <summary className="project-summary">
                  <span className="project-num">{project.number}</span>
                  <span className="project-title-text">{project.title}</span>
                  <span>
                    {isRelevant && (
                      <span className="project-relevant-tag">Relevan untuk Anda</span>
                    )}
                  </span>
                  <span className="project-cat">{project.category}</span>
                  <span className="project-year">{project.year}</span>
                  <span className="project-arrow" aria-hidden="true">
                    ▸
                  </span>
                </summary>

                {/* M4: grid-template-rows 0fr -> 1fr smooth expand */}
                <div className="project-details-grid">
                  <div className="project-details-inner">
                    <div className="project-details-pad">
                      <div className="project-narrative">
                        <p>{project.summary}</p>
                        <p>
                          <strong>Masalah:</strong> {project.problem}
                        </p>
                        <p>
                          <strong>Pendekatan:</strong> {project.approach}
                        </p>
                        <p>
                          <strong>Sorotan teknis:</strong> {project.highlights.join(' ')}
                        </p>
                        <p className="project-stack-line">
                          Teknologi: {project.stack.join(', ')}.
                        </p>

                        <div className="project-links">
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

                      <ProjectSpecimen project={project} />
                    </div>
                  </div>
                </div>
              </m.details>
            );
          })}
        </div>
      </div>
    </m.section>
  );
}
