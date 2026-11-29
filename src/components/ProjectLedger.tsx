import { portfolioData, ProjectItem } from '../data/portfolio';

interface ProjectLedgerProps {
  highlightedIds: string[];
}

function ProjectSpecimen({ project }: { project: ProjectItem }) {
  if (project.id === 'slonest') {
    const sampleBars = [34, 52, 44, 68, 56, 74, 62, 80, 64, 72];
    return (
      <div className="specimen-box">
        <p className="specimen-caption">Contoh tampilan — grafik aktivitas jeda layar (contoh)</p>
        <div className="specimen-bars" aria-hidden="true">
          {sampleBars.map((height, index) => (
            <span key={index} className="specimen-bar" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'fotokan') {
    return (
      <div className="specimen-box">
        <p className="specimen-caption">Contoh tampilan — konfigurasi sesi photobooth</p>
        <table className="specimen-table">
          <tbody>
            <tr>
              <td>Mode kamera</td>
              <td>Depan / Belakang / Cermin</td>
            </tr>
            <tr>
              <td>Pengatur waktu</td>
              <td>3 dtk / 5 dtk / 10 dtk</td>
            </tr>
            <tr>
              <td>Format unduhan</td>
              <td>Strip 2–6 foto, Kolase 2×2 &amp; 2×3</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  if (project.id === 'xvoid') {
    return (
      <div className="specimen-box">
        <p className="specimen-caption">Tautan aktif — xvoid-hub.vercel.app</p>
        <table className="specimen-table">
          <tbody>
            <tr>
              <td>Cakupan</td>
              <td>Intelligence · OSINT · Security · Tools</td>
            </tr>
            <tr>
              <td>Repositori</td>
              <td>github.com/azbytex/project-xvoid</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="specimen-box">
      <p className="specimen-caption">Contoh struktur alur — Camera Tracking Automation</p>
      <pre className="specimen-terminal">
{`[CameraX] frame masuk -> deteksi target -> penyesuaian pelacakan
Platform: Android (Kotlin)`}
      </pre>
    </div>
  );
}

export function ProjectLedger({ highlightedIds }: ProjectLedgerProps) {
  return (
    <section id="proyek" className="content-section" aria-labelledby="proyek-heading">
      <div className="container">
        <h2 id="proyek-heading" className="section-heading">
          Proyek yang sudah dibangun.
        </h2>

        <div className="ledger">
          {portfolioData.projects.map((project) => {
            const isHighlighted = highlightedIds.includes(project.id);
            return (
              <details
                key={project.id}
                className={`ledger-row ${isHighlighted ? 'is-highlighted' : ''}`}
              >
                <summary className="ledger-summary">
                  <span className="ledger-no">{project.number}</span>
                  <span className="ledger-title-wrap">
                    <span className="ledger-title">{project.title}</span>
                    <span className="ledger-brief">{project.summary}</span>
                  </span>
                  <span className="ledger-cat">{project.category}</span>
                  <span className="ledger-year">{project.year}</span>
                  <span className="ledger-arrow" aria-hidden="true">
                    ▸
                  </span>
                </summary>

                <div className="ledger-body">
                  <ol className="ledger-paragraphs">
                    <li>
                      <strong>1. Masalah:</strong> {project.problem}
                    </li>
                    <li>
                      <strong>2. Pendekatan:</strong> {project.approach}
                    </li>
                    <li>
                      <strong>3. Bukti:</strong> {project.proof}
                    </li>
                  </ol>

                  <p className="ledger-stack">Teknologi: {project.stack.join(' · ')}</p>

                  <ProjectSpecimen project={project} />

                  <div className="ledger-links">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
