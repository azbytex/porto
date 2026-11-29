import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { portfolioData, ProjectItem, RoleId } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';
import { Curtain } from './Curtain';
import { SectionHeading } from './AnimatedMotionPrimitives';

interface ProjectListProps {
  selectedRole: RoleId | null;
}

function FeaturedSpecimen({ project }: { project: ProjectItem }) {
  const [fotokanMode, setFotokanMode] = useState<'strip' | 'kolase' | 'mirror'>('strip');

  if (project.id === 'slonest') {
    const bars = [26, 48, 22, 56, 36, 68, 52, 84];
    return (
      <div className="featured-specimen">
        <div className="specimen-meta-head">
          <span>Aktivitas jeda layar</span>
          <span className="specimen-accent-label">Real-time</span>
        </div>

        <div className="specimen-pill-bars" aria-hidden="true">
          {bars.map((pct, i) => (
            <m.span
              key={i}
              className={`specimen-pill-bar ${i === bars.length - 1 ? 'is-accent' : ''}`}
              initial={{ scaleY: 0.2 }}
              animate={{ scaleY: pct / 100 }}
              transition={{ duration: 0.45, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </div>

        <p className="specimen-foot">
          Pratinjau sinkronisasi misi harian perangkat Ibu &amp; anak.
        </p>
      </div>
    );
  }

  if (project.id === 'fotokan') {
    return (
      <div className="featured-specimen">
        <div className="specimen-meta-head">
          <span>Studio Photobooth</span>
          <span className="specimen-accent-label">Browser</span>
        </div>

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

        <p className="specimen-foot">
          {fotokanMode === 'strip'
            ? 'Layout strip 2, 3, 4, atau 6 foto siap unduh langsung.'
            : fotokanMode === 'kolase'
              ? 'Kolase grid 2×2 dan 2×3 dengan timer 3, 5, atau 10 detik.'
              : 'Kamera depan/belakang dengan mode cermin & efek flash.'}
        </p>
      </div>
    );
  }

  if (project.id === 'xvoid') {
    return (
      <div className="featured-specimen">
        <div className="specimen-meta-head">
          <span>xvoid-hub.vercel.app</span>
          <span className="specimen-accent-label">Online</span>
        </div>
        <pre className="specimen-terminal">
{`Portal : X-Void Web Hub
Fokus  : Intelligence · OSINT · Security
Status : Aktif & dapat diakses publik`}
        </pre>
        <p className="specimen-foot">
          Platform terpusat ekosistem tools X-Void berbasis Python &amp; web.
        </p>
      </div>
    );
  }

  return (
    <div className="featured-specimen">
      <div className="specimen-meta-head">
        <span>Camera Tracking</span>
        <span className="specimen-accent-label">Kotlin</span>
      </div>
      <pre className="specimen-terminal">
{`[Android Native]
Camera Frame -> Target Detection -> Auto Track`}
      </pre>
      <p className="specimen-foot">
        Otomasi pelacakan kamera real-time di perangkat Android.
      </p>
    </div>
  );
}

export function ProjectList({ selectedRole }: ProjectListProps) {
  const { motionLevel } = useMotionPrefs();

  const activeOption = selectedRole
    ? portfolioData.roleOptions.find((opt) => opt.id === selectedRole) ?? null
    : null;

  const topIds: readonly string[] = activeOption?.topProjectIds ?? [];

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

  const [featuredId, setFeaturedId] = useState<string>(orderedProjects[0].id);

  // Sync featured card to the top relevant project when visitor selects a role
  useEffect(() => {
    if (activeOption) {
      setFeaturedId(activeOption.topProjectIds[0]);
    }
  }, [activeOption]);

  const featuredProject =
    orderedProjects.find((p) => p.id === featuredId) ?? orderedProjects[0];
  const secondaryProjects = orderedProjects.filter((p) => p.id !== featuredProject.id);

  const canAnimate = motionLevel !== 'none';
  const useFlip = motionLevel === 'full';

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

          {/* Featured Spotlight Card */}
          <AnimatePresence mode="wait">
            <m.article
              key={featuredProject.id}
              className={`featured-card ${
                topIds.includes(featuredProject.id) ? 'is-relevant' : ''
              }`}
              initial={canAnimate ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={canAnimate ? { opacity: 0, y: -8 } : undefined}
              transition={{ duration: canAnimate ? 0.28 : 0, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="featured-left">
                <div className="featured-meta">
                  <span className="featured-index">{featuredProject.number} · Unggulan</span>
                  <span className="project-cat-pill">{featuredProject.category}</span>
                  <span className="project-year-pill">{featuredProject.year}</span>
                  {topIds.includes(featuredProject.id) && (
                    <span className="project-relevant-tag">Relevan untuk Anda</span>
                  )}
                </div>

                <h3 className="featured-title">{featuredProject.title}</h3>
                <p className="featured-summary">{featuredProject.summary}</p>

                <div className="featured-pillars">
                  <div>
                    <div className="pillar-label">Masalah</div>
                    <p className="pillar-text">{featuredProject.problem}</p>
                  </div>
                  <div>
                    <div className="pillar-label">Pendekatan</div>
                    <p className="pillar-text">{featuredProject.approach}</p>
                  </div>
                  <div>
                    <div className="pillar-label">Sorotan teknis</div>
                    <p className="pillar-text">{featuredProject.highlights[0]}</p>
                  </div>
                </div>

                <p className="project-stack-line">
                  {featuredProject.stack.join(' · ')}
                </p>

                <div className="project-links">
                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-ext-link"
                  >
                    <span>Buka kode sumber</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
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

              <FeaturedSpecimen project={featuredProject} />
            </m.article>
          </AnimatePresence>

          {/* 3-Column Secondary Project Cards */}
          <div className="secondary-grid">
            {secondaryProjects.map((project) => {
              const isRelevant = topIds.includes(project.id);
              return (
                <m.article
                  key={project.id}
                  layout={useFlip ? 'position' : false}
                  transition={
                    useFlip
                      ? { duration: 0.42, ease: [0.2, 0, 0, 1] }
                      : { duration: 0 }
                  }
                  className={`secondary-card ${isRelevant ? 'is-relevant' : ''}`}
                >
                  <button
                    type="button"
                    className="secondary-card-select"
                    onClick={() => setFeaturedId(project.id)}
                    aria-label={`Tampilkan detail ${project.title}`}
                  >
                    <div className="secondary-top">
                      <span className="project-num">{project.number}</span>
                      <span className="project-cat-pill">{project.category}</span>
                    </div>

                    {isRelevant && (
                      <span className="project-relevant-tag" style={{ alignSelf: 'flex-start' }}>
                        Relevan untuk Anda
                      </span>
                    )}

                    <h3 className="secondary-title">{project.title}</h3>
                    <p className="secondary-summary">{project.summary}</p>
                  </button>

                  <div className="secondary-footer">
                    <span className="project-year">{project.year}</span>
                    <a
                      href={project.liveUrl ?? project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-ext-link"
                    >
                      <span>Lihat proyek</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </m.article>
              );
            })}
          </div>

          {/* GitHub Archive Strip */}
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
