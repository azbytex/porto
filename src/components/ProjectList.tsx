import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { portfolioData, ProjectItem, RoleId } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';
import { Curtain } from './Curtain';
import { SectionHeading } from './AnimatedMotionPrimitives';

interface ProjectListProps {
  selectedRole: RoleId | null;
}

function ProjectSpecimen({ project }: { project: ProjectItem }) {
  const [fotokanMode, setFotokanMode] = useState<'strip' | 'kolase' | 'mirror'>('strip');

  if (project.id === 'slonest') {
    const heights = [20, 34, 26, 44, 36, 50, 38, 46];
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
        <div className="specimen-head-row">
          <p className="specimen-caption">Simulasi mode — Fotokan</p>
          <div className="specimen-tabs">
            {(['strip', 'kolase', 'mirror'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                className="specimen-tab-btn"
                aria-pressed={fotokanMode === mode}
                onClick={() => setFotokanMode(mode)}
              >
                {mode === 'strip' ? 'Strip' : mode === 'kolase' ? 'Kolase' : 'Mirror'}
              </button>
            ))}
          </div>
        </div>
        <div className="specimen-rows">
          <div className="specimen-row-item">
            <span>Mode aktif</span>
            <span>
              {fotokanMode === 'strip'
                ? 'Strip 2, 3, 4, atau 6 foto'
                : fotokanMode === 'kolase'
                  ? 'Kolase 2×2 & 2×3 siap unduh'
                  : 'Kamera depan/belakang · Cermin'}
            </span>
          </div>
          <div className="specimen-row-item">
            <span>Timer</span>
            <span>3, 5, 10 detik · efek flash</span>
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
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ slonest: true });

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

  function toggleRow(id: string) {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const useFlip = motionLevel === 'full';
  const canAnimate = motionLevel !== 'none';

  return (
    <Curtain>
      <section id="proyek" aria-labelledby="proyek-heading">
        <div className="container">
          <div className="projects-header-row">
            <SectionHeading id="proyek-heading" text="Proyek yang sudah dibangun." />
            <p className="projects-sublead">
              Karya pilihan yang bisa langsung dibuka kode sumber maupun demonya.
            </p>
          </div>

          <div className="project-list">
            {orderedProjects.map((project) => {
              const isRelevant = topIds.includes(project.id);
              const isOpen = Boolean(openIds[project.id]);
              const panelId = `project-panel-${project.id}`;

              return (
                <m.article
                  key={project.id}
                  layout={useFlip ? 'position' : false}
                  transition={
                    useFlip
                      ? { duration: 0.45, ease: [0.2, 0, 0, 1] }
                      : { duration: 0 }
                  }
                  className={`project-row ${isRelevant ? 'is-relevant' : ''} ${
                    isOpen ? 'is-open' : ''
                  }`}
                >
                  <button
                    type="button"
                    className="project-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleRow(project.id)}
                  >
                    <span className="project-num">{project.number}</span>

                    <span className="project-main-info">
                      <span className="project-title-line">
                        <span className="project-title-text">{project.title}</span>
                        {isRelevant && (
                          <span className="project-relevant-tag">Relevan untuk Anda</span>
                        )}
                      </span>
                      <span className="project-row-summary">{project.summary}</span>
                    </span>

                    <span className="project-meta-pills">
                      <span className="project-cat-pill">{project.category}</span>
                      <span className="project-year-pill">{project.year}</span>
                    </span>

                    <span
                      className={`project-arrow ${isOpen ? 'is-rotated' : ''}`}
                      aria-hidden="true"
                    >
                      ▸
                    </span>
                  </button>

                  {/* M8: Ultra-smooth Motion accordion expand/collapse */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={panelId}
                        className="project-panel-collapse"
                        initial={canAnimate ? { height: 0, opacity: 0 } : false}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={canAnimate ? { height: 0, opacity: 0 } : undefined}
                        transition={{
                          duration: canAnimate ? 0.34 : 0,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <div className="project-details-inner">
                          <div className="project-details-pad">
                            <div className="project-narrative">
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
                                Teknologi: {project.stack.join(' · ')}
                              </p>

                              <div className="project-links">
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="project-ext-link"
                                >
                                  <span>Buka kode sumber</span>
                                  <ArrowUpRight size={15} aria-hidden="true" />
                                </a>
                                {project.liveUrl && (
                                  <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-ext-link is-primary"
                                  >
                                    <span>Buka situs langsung</span>
                                    <ArrowUpRight size={15} aria-hidden="true" />
                                  </a>
                                )}
                              </div>
                            </div>

                            <ProjectSpecimen project={project} />
                          </div>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </m.article>
              );
            })}
          </div>

          <div className="archive-block">
            <div className="archive-header">
              <h3 className="archive-title">Repositori GitHub lainnya</h3>
              <a
                href={portfolioData.profile.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="archive-all-link"
              >
                <span>Semua di {portfolioData.profile.githubHandle}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="archive-grid">
              {portfolioData.otherRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="archive-card"
                >
                  <div className="archive-card-top">
                    <span className="archive-tag">{repo.tag}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </div>
                  <div className="archive-name">{repo.name}</div>
                  <p className="archive-desc">{repo.description}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Curtain>
  );
}
