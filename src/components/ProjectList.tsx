import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { portfolioData, ProjectItem } from '../data/portfolio';
import { Curtain } from './Curtain';
import { SectionHeading } from './AnimatedMotionPrimitives';

function FeaturedVisual({ project }: { project: ProjectItem }) {
  if (project.id === 'slonest') {
    return (
      <div className="featured-visual is-image">
        <img
          src="/projects/slonest.jpg"
          alt="Pratinjau aplikasi Slonest dari README GitHub"
          className="featured-visual-img"
          width={960}
          height={640}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  if (project.id === 'xvoid') {
    return (
      <div className="featured-visual is-image">
        <img
          src="/projects/xvoid.jpg"
          alt="Pratinjau platform X-Void Hub dari README GitHub"
          className="featured-visual-img"
          width={960}
          height={640}
          loading="lazy"
          decoding="async"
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

export function ProjectList() {
  const [featuredId, setFeaturedId] = useState<string>(portfolioData.projects[0].id);

  const featuredProject =
    portfolioData.projects.find((p) => p.id === featuredId) ?? portfolioData.projects[0];
  const secondaryProjects = portfolioData.projects.filter((p) => p.id !== featuredProject.id);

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

          <AnimatePresence mode="wait">
            <m.article
              key={featuredProject.id}
              className="featured-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="featured-left">
                <p className="project-plain-meta">
                  <span>{featuredProject.category}</span>
                  <span> · </span>
                  <span>{featuredProject.year}</span>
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

          <div className="secondary-grid">
            {secondaryProjects.map((project) => (
              <m.article
                key={project.id}
                layout="position"
                transition={{ duration: 0.42, ease: [0.2, 0, 0, 1] }}
                className="secondary-card"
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
            ))}

            {/* Mobile-only 4th tile to keep 2x2 grid symmetrical */}
            <a
              href={portfolioData.profile.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-card secondary-more-tile"
            >
              <span className="project-plain-meta">GitHub · @azbytex</span>
              <span className="secondary-title">Lihat semua repositori lainnya</span>
              <span className="secondary-ext-link">
                <span>Buka GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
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
