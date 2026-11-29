import { portfolioData } from '../data/portfolio';

export function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="site-brand">
          {portfolioData.profile.handle}
        </a>

        <nav className="site-nav" aria-label="Navigasi utama">
          <a href="#cocokkan">Cocokkan</a>
          <a href="#proyek">Proyek</a>
          <a href="#jejak">Jejak</a>
          <a href="#kontak">Kontak</a>
        </nav>
      </div>
    </header>
  );
}
