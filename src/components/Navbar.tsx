import { useState } from 'react';
import { Command, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onOpenCommand: () => void;
}

const navItems = [
  { id: 'tentang', label: 'Tentang', href: '#tentang' },
  { id: 'proyek', label: 'Proyek', href: '#proyek' },
  { id: 'pengalaman', label: 'Pengalaman', href: '#pengalaman' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

export function Navbar({ activeSection, onOpenCommand }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Beranda">
          <span className="brand-mark">{portfolioData.profile.initials}</span>
          <span>{portfolioData.profile.handle}</span>
        </a>

        <nav className="nav-links" aria-label="Navigasi Utama">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="cmd-btn"
            onClick={onOpenCommand}
            aria-label="Buka palet perintah"
          >
            <Command size={14} />
            <span className="cmd-label">Menu Cepat</span>
            <kbd className="kbd">Ctrl K</kbd>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}
