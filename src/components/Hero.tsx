import { portfolioData } from '../data/portfolio';

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <h1 className="poster-name">
          <span className="poster-line">{portfolioData.profile.posterLine1}</span>
          <span className="poster-line">{portfolioData.profile.posterLine2}</span>
        </h1>

        <div className="hero-copy-block">
          <p className="hero-pitch">{portfolioData.profile.pitch}</p>
          <p className="hero-bio">{portfolioData.profile.bio}</p>
          <p className="hero-status" data-nsd-proposed="true">
            {portfolioData.profile.statusProposal}
          </p>

          <div className="hero-lead-actions">
            <a href="#cocokkan" className="btn-primary">
              Saya sedang mencari…
            </a>
            <a href="#proyek" className="text-action">
              Lihat proyek
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
