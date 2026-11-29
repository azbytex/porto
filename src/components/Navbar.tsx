import { useEffect, useRef, useState } from 'react';
import { Contrast, Moon, Sun } from 'lucide-react';
import { m, useMotionValueEvent, useScroll } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { ThemeMode, useMotionPrefs } from './MotionProvider';
import { BrandLogo } from './BrandLogo';

const navItems = [
  { id: 'proyek', label: 'Proyek', href: '#proyek' },
  { id: 'jejak', label: 'Jejak', href: '#jejak' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

const themeOptions: { value: ThemeMode; label: string }[] = [
  { value: 'mix', label: 'Mode Mix (Putih & Gelap)' },
  { value: 'light', label: 'Mode Terang' },
  { value: 'dark', label: 'Mode Gelap' },
];

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  if (mode === 'mix') return <Contrast size={15} aria-hidden="true" />;
  if (mode === 'light') return <Sun size={15} aria-hidden="true" />;
  return <Moon size={15} aria-hidden="true" />;
}

export function Navbar() {
  const { theme, setThemeMode } = useMotionPrefs();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState('proyek');
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (menuOpen) {
      setHidden(false);
      lastY.current = latest;
      return;
    }
    if (latest > 120 && latest > lastY.current + 6) {
      setHidden(true);
    } else if (latest < lastY.current - 6 || latest <= 80) {
      setHidden(false);
    }
    lastY.current = latest;
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className={`site-header ${hidden ? 'is-hidden' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="site-brand" aria-label="Beranda Azka Marta Viqar">
          <BrandLogo size={32} />
          <span className="site-brand-handle">@{portfolioData.profile.handle}</span>
        </a>

        <div className="header-right">
          <nav className="nav-inline" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <div key={item.id} className="nav-link-wrap">
                  <a
                    href={item.href}
                    className={`nav-link-item ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                  {isActive && (
                    <m.span
                      layoutId="nav-active-indicator"
                      className="nav-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* 3-Mode Icon-only Theme Switcher (Mix / Terang / Gelap) */}
          <div className="theme-switch-group" role="group" aria-label="Pilih mode tampilan">
            {themeOptions.map((opt) => {
              const active = theme === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  className="theme-switch-btn is-icon"
                  aria-label={opt.label}
                  title={opt.label}
                  aria-pressed={active}
                  onClick={(e) => setThemeMode(opt.value, e)}
                >
                  {active && (
                    <m.span
                      layoutId="theme-pill-bg"
                      className="theme-switch-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <m.span
                    className="theme-icon-wrap"
                    animate={{ scale: active ? 1.06 : 0.96, rotate: active ? 0 : -8 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                  >
                    <ThemeIcon mode={opt.value} />
                  </m.span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <m.line
                x1="3"
                y1="7"
                x2="17"
                y2="7"
                stroke="currentColor"
                strokeWidth="1.6"
                animate={menuOpen ? { y1: 10, y2: 10, rotate: 45 } : { y1: 7, y2: 7, rotate: 0 }}
                style={{ transformOrigin: '10px 10px' }}
                transition={{ duration: 0.2 }}
              />
              <m.line
                x1="3"
                y1="13"
                x2="17"
                y2="13"
                stroke="currentColor"
                strokeWidth="1.6"
                animate={menuOpen ? { y1: 10, y2: 10, rotate: -45 } : { y1: 13, y2: 13, rotate: 0 }}
                style={{ transformOrigin: '10px 10px' }}
                transition={{ duration: 0.2 }}
              />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-menu-panel" aria-label="Navigasi seluler">
          {navItems.map((item) => (
            <a key={item.id} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
