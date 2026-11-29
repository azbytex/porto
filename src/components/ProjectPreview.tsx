export function ProjectPreview({ projectId }: { projectId: string }) {
  if (projectId === 'slonest') {
    const bars = [28, 42, 36, 52, 48, 60, 44, 56, 68, 54, 72, 62, 66, 78];
    return (
      <div className="project-preview" aria-hidden="true">
        <div className="preview-topbar">
          <span className="preview-dot-row">
            <i />
            <i />
            <i />
          </span>
          <span className="preview-url">slonest.pwa · socket.io</span>
          <span className="preview-badge-live">Pause Active</span>
        </div>
        <div className="preview-bars">
          {bars.map((h, idx) => (
            <span
              key={idx}
              className={`preview-bar ${idx === 10 ? 'warn' : ''}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'fotokan') {
    return (
      <div className="project-preview" aria-hidden="true">
        <div className="preview-topbar">
          <span className="preview-dot-row">
            <i />
            <i />
            <i />
          </span>
          <span className="preview-url">fotokan · studio-2x2</span>
          <span className="preview-badge-live">Timer 3s</span>
        </div>
        <div className="preview-ui-specimen">
          <span className="specimen-pill active">Strip 4 Foto</span>
          <span className="specimen-pill">Kolase 2×2</span>
          <span className="specimen-pill">Mirror ON</span>
        </div>
      </div>
    );
  }

  if (projectId === 'xvoid') {
    return (
      <div className="project-preview" aria-hidden="true">
        <div className="preview-topbar">
          <span className="preview-dot-row">
            <i />
            <i />
            <i />
          </span>
          <span className="preview-url">xvoid-hub.vercel.app</span>
          <span className="preview-badge-live">ONLINE</span>
        </div>
        <div className="preview-rows">
          <div className="preview-row">
            <span>INTELLIGENCE · OSINT</span>
            <span className="preview-tag">Active</span>
          </div>
          <div className="preview-row">
            <span>SECURITY · TOOLS</span>
            <span className="preview-tag">Vercel</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview" aria-hidden="true">
      <div className="preview-topbar">
        <span className="preview-dot-row">
          <i />
          <i />
          <i />
        </span>
        <span className="preview-url">vision_app · Kotlin</span>
        <span className="preview-badge-live">TRACKING</span>
      </div>
      <div className="preview-terminal">
        <div>
          <span className="term-ok">✓</span> CameraX Pipeline <span className="term-dim">(ready)</span>
        </div>
        <div>
          <span className="term-ok">✓</span> Auto Target Lock <span className="term-dim">(android)</span>
        </div>
      </div>
    </div>
  );
}
