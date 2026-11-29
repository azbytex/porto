import { ArrowUpRight, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="project-meta" style={{ marginBottom: 8 }}>
              <span className="project-badge">{project.category}</span>
              <span>{project.year}</span>
            </div>
            <h3 id="modal-project-title" className="project-title" style={{ margin: 0, fontSize: 22 }}>
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="close-btn"
            onClick={onClose}
            aria-label="Tutup detail proyek"
          >
            <X size={16} />
          </button>
        </div>

        <p className="card-body" style={{ marginBottom: 18 }}>
          {project.summary}
        </p>

        <div style={{ display: 'grid', gap: 14, marginBottom: 18 }}>
          <div className="card" style={{ padding: 16 }}>
            <div className="card-label" style={{ marginBottom: 6 }}>
              Masalah
            </div>
            <p className="card-body" style={{ fontSize: 13.5 }}>
              {project.problem}
            </p>
          </div>
          <div className="card" style={{ padding: 16 }}>
            <div className="card-label" style={{ marginBottom: 6 }}>
              Pendekatan &amp; Solusi
            </div>
            <p className="card-body" style={{ fontSize: 13.5 }}>
              {project.solution}
            </p>
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div className="card-label">Sorotan Teknis</div>
          <ul className="highlight-list">
            {project.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginBottom: 22 }}>
          <div className="card-label">Teknologi</div>
          <div className="chip-list">
            {project.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <Github size={15} />
            Lihat Kode Sumber
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Buka Live Demo
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

