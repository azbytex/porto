import { useMemo } from 'react';
import { m } from 'motion/react';
import { portfolioData, ProjectItem, RoleId } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';
import { Curtain } from './Curtain';
import { SectionHeading } from './AnimatedMotionPrimitives';

interface ProjectListProps {
  selectedRole: RoleId | null;
}

function ProjectSpecimen({ project }: { project: ProjectItem }) {
  if (project.id === 'slonest') {
    const heights = [20, 32, 26, 42, 36, 48, 38, 46];
    return (
      <div className="specimen-panel">
        <p className="specimen-caption">Contoh tampilan — aktivitas jeda layar (contoh)</p>
        <svg className="specimen-svg-bars" viewBox="0 0 200 54" aria-hidden="true">
          {heights.map((h, i) => (
            <line key={i} x1={12 + i * 24} y1={52} x2={12 + i * 24} y2={52 - h} />
          ))}
        </svg>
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

  // M4: Reorder matching 2 projects to top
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

  const useFlip = motionLevel === 'full';

  return (
    <Curtain>
      <section id="proyek" aria-labelledby="proyek-heading">
        <div className="container">
          <SectionHeading id="proyek-heading" text="Proyek yang sudah dibangun." />

          <div className="project-list">
            {orderedProjects.map((project) => {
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

                  {/* M8: smooth expand + drawn specimen */}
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

          <div className="other-repos-note">
            <span>Repositori lainnya:</span>
            {portfolioData.otherRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {repo.name}
              </a>
            ))}
            <a
              href={portfolioData.profile.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Semua di {portfolioData.profile.githubHandle}
            </a>
          </div>
        </div>
      </section>
    </Curtain>
  );
}
