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

function FeaturedVisual({ project }: { project: ProjectItem }) {
  if (project.id === 'slonest') {
    return (
      <div className="featured-visual is-image">
        <img
          src="/projects/slonest.png"
          alt="Pratinjau aplikasi Slonest dari README GitHub"
          className="featured-visual-img"
          loading="lazy"
        />
      </div>
    );
  }

  if (project.id === 'xvoid') {
    return (
      <div className="featured-visual is-image">
        <img
          src="/projects/xvoid.png"
          alt="Pratinjau platform X-Void Hub dari README GitHub"
          className="featured-visual-img"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="featured-visual is-text">
      <p className="visual-type">{project.category}</p>
      <p className="visual-title">{project.title}</p>
      <p className="visual-note">{project.proof}</p>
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
              Karya pilihan yang bisa langsung dibuka repositori maupun demonya.
            </p>
          </div>

          {/* Featured Spotlight Card (Title, Tipe, Deskripsi, Repo + Gambar README) */}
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
                <p className="project-plain-meta">
                  <span>{featuredProject.category}</span>
                  <span> · </span>
                  <span>{featuredProject.year}</span>
                  {topIds.includes(featuredProject.id) && (
                    <>
                      <span> · </span>
                      <span className="project-relevant-text">Relevan untuk Anda</span>
                    </>
                  )}
                </p>

                <h3 className="featured-title">{featuredProject.title}</h3>
                <p className="featured-summary">{featuredProject.summary}</p>

                <div className="project-links">
                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-ext-link"
                  >
                    <span>Lihat repositori</span>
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

              <FeaturedVisual project={featuredProject} />
            </m.article>
          </AnimatePresence>

          {/* 3-Column Secondary Project Cards (Simple: Title, Tipe, Deskripsi, Repo) */}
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
                    aria-label={`Tampilkan ${project.title}`}
                  >
                    <p className="project-plain-meta">
                      <span>{project.category}</span>
                      <span> · </span>
                      <span>{project.year}</span>
                      {isRelevant && (
                        <>
                          <span> · </span>
                          <span className="project-relevant-text">Relevan</span>
                        </>
                      )}
                    </p>

                    <h3 className="secondary-title">{project.title}</h3>
                    <p className="secondary-summary">{project.summary}</p>
                  </button>

                  <div className="secondary-footer">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-ext-link"
                    >
                      <span>Repositori</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="secondary-ext-link"
                      >
                        <span>Demo</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </m.article>
              );
            })}
          </div>

          {/* Simple Archive Links */}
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
                    <span className="archive-type">{repo.tag}</span>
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
