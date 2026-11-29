import { MouseEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Instagram,
  Layers,
  MapPin,
  Terminal,
} from 'lucide-react';
import { portfolioData, ProjectCategory, ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { ProjectModal } from './components/ProjectModal';
import { ProjectPreview } from './components/ProjectPreview';
import { ContactSection } from './components/ContactSection';

const categories: ProjectCategory[] = ['Semua', 'Fullstack', 'Frontend', 'Mobile & Automation'];

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSection, setActiveSection] = useState('tentang');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') return portfolioData.projects;
    return portfolioData.projects.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(portfolioData.profile.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
        setSelectedProject(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const ids = ['tentang', 'proyek', 'pengalaman', 'kontak'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-glow" />
        <div className="ambient-grid" />
      </div>

      <div id="top" className="app-shell">
        <Navbar activeSection={activeSection} onOpenCommand={() => setCommandOpen(true)} />

        <main>
          {/* Hero */}
          <section className="hero">
            <div className="container hero-layout">
              <div>
                <div className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{portfolioData.profile.statusText}</span>
                </div>

                <h1 className="hero-title">{portfolioData.profile.headline}</h1>
                <p className="hero-desc">{portfolioData.profile.subheadline}</p>

                <div className="hero-actions">
                  <a href="#proyek" className="btn btn-primary">
                    Lihat Proyek Unggulan
                    <ArrowRight size={15} />
                  </a>
                  <a href="#kontak" className="btn btn-secondary">
                    Hubungi Saya
                  </a>
                  <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                    {copiedEmail ? <Check size={15} color="var(--emerald)" /> : <Copy size={15} />}
                    {copiedEmail ? 'Email Disalin' : 'Salin Email'}
                  </button>
                </div>

                <div className="hero-meta">
                  <span className="hero-meta-item">
                    <Terminal size={14} color="var(--text-muted)" />
                    {portfolioData.profile.role}
                  </span>
                  <span className="hero-meta-item">
                    <MapPin size={14} color="var(--text-muted)" />
                    {portfolioData.profile.location}
                  </span>

                  <div className="social-row">
                    <a
                      href={portfolioData.profile.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-link"
                      aria-label="GitHub @azbytex"
                      title="GitHub (@azbytex)"
                    >
                      <Github size={16} />
                    </a>
                    <a
                      href={portfolioData.profile.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-link"
                      aria-label="Instagram @zkaraa___"
                      title="Instagram (@zkaraa___)"
                    >
                      <Instagram size={16} />
                    </a>
                  </div>
                </div>
              </div>

              <aside className="hero-spec-card" aria-label="Ringkasan Profil Teknis">
                <div className="spec-header">
                  <span className="spec-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span>portfolio.config.ts</span>
                </div>
                <div className="spec-body">
                  <pre className="spec-code">
                    <code>
                      <span className="k">export const</span> <span className="p">profile</span> = {'{\n'}
                      {'  '}nama: <span className="s">"{portfolioData.profile.name}"</span>,{'\n'}
                      {'  '}kampus: <span className="s">"UNIKOM Bandung"</span>,{'\n'}
                      {'  '}prodi: <span className="s">"S1 Sistem Informasi"</span>,{'\n'}
                      {'  '}fokus: [<span className="s">"Web"</span>, <span className="s">"Flutter"</span>, <span className="s">"TypeScript"</span>],{'\n'}
                      {'  '}deploy: <span className="g">"Vercel Edge Network"</span>{'\n'}
                      {'}'};
                    </code>
                  </pre>

                  <div className="spec-footer">
                    <span>Build: Vite + React 19</span>
                    <span className="spec-pill">
                      <span className="status-dot" style={{ width: 6, height: 6 }} />
                      Vercel Ready
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          </section>

          {/* Tentang & Tech Stack */}
          <section id="tentang" className="section">
            <div className="container">
              <div className="section-header">
                <span className="section-eyebrow">01 / Tentang &amp; Keahlian</span>
                <h2 className="section-title">Ringkas, terstruktur, dan berorientasi performa.</h2>
              </div>

              <div className="bento-grid">
                <article className="card spotlight-card col-7" onMouseMove={handleSpotlightMove}>
                  <div className="card-label">
                    <Code2 size={14} />
                    Profil Rekayasa
                  </div>
                  <h3 className="card-heading">{portfolioData.profile.aboutTitle}</h3>
                  <p className="card-body">{portfolioData.profile.aboutParagraph}</p>

                  <div className="stats-row">
                    {portfolioData.profile.stats.map((stat) => (
                      <div key={stat.label}>
                        <div className="stat-value">{stat.value}</div>
                        <div className="stat-label">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="card spotlight-card col-5" onMouseMove={handleSpotlightMove}>
                  <div className="card-label">
                    <Layers size={14} />
                    Tech Stack Utama
                  </div>
                  <div className="stack-groups">
                    {portfolioData.techStack.map((group) => (
                      <div key={group.label}>
                        <div className="stack-group-title">{group.label}</div>
                        <div className="chip-list">
                          {group.items.map((tech) => (
                            <span key={tech} className="chip">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Proyek */}
          <section id="proyek" className="section">
            <div className="container">
              <div className="projects-toolbar">
                <div className="section-header">
                  <span className="section-eyebrow">02 / Proyek Unggulan</span>
                  <h2 className="section-title">Karya pilihan yang pernah dibangun.</h2>
                  <p className="section-subtitle">
                    Klik salah satu kartu untuk membaca studi kasus singkat, tantangan teknis, dan detail arsitektur.
                  </p>
                </div>

                <div className="filter-tabs" role="tablist" aria-label="Filter kategori proyek">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat}
                      className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="projects-grid">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="card spotlight-card project-card"
                    onMouseMove={handleSpotlightMove}
                    onClick={() => setSelectedProject(project)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Buka detail ${project.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                  >
                    <div>
                      <ProjectPreview projectId={project.id} />

                      <div className="project-top">
                        <div className="project-meta">
                          <span className="project-badge">{project.category}</span>
                          <span>{project.year}</span>
                        </div>
                        <ArrowUpRight size={16} color="var(--text-muted)" />
                      </div>

                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>
                    </div>

                    <div>
                      <div className="chip-list" style={{ marginBottom: 14 }}>
                        {project.stack.map((tech) => (
                          <span key={tech} className="chip">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-footer">
                        <span className="text-link">Lihat studi kasus</span>
                        <div className="project-links" onClick={(e) => e.stopPropagation()}>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link"
                          >
                            <Github size={14} />
                            Repo
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-link"
                            >
                              Demo
                              <ArrowUpRight size={14} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Pengalaman & Pendidikan */}
          <section id="pengalaman" className="section">
            <div className="container">
              <div className="section-header">
                <span className="section-eyebrow">03 / Perjalanan</span>
                <h2 className="section-title">Pengalaman &amp; Pendidikan.</h2>
              </div>

              <div className="timeline">
                {portfolioData.experiences.map((exp) => (
                  <div key={`${exp.role}-${exp.period}`} className="timeline-item">
                    <span className="timeline-dot" aria-hidden="true" />
                    <div className="timeline-head">
                      <h3 className="timeline-role">{exp.role}</h3>
                      <span className="timeline-period">{exp.period}</span>
                    </div>
                    <div className="timeline-org">{exp.org}</div>
                    <p className="timeline-desc">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <ContactSection copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <span>
              &copy; {new Date().getFullYear()} {portfolioData.profile.name}. Dibangun dengan React, TypeScript &amp; siap deploy di Vercel.
            </span>
            <span>Tekan Ctrl+K untuk navigasi cepat</span>
          </div>
        </footer>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onCopyEmail={handleCopyEmail}
      />
    </>
  );
}

export default App;
