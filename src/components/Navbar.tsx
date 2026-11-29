import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';

const navItems = [
  { id: 'cocokkan', label: 'Cocokkan', href: '#cocokkan' },
  { id: 'proyek', label: 'Proyek', href: '#proyek' },
  { id: 'jejak', label: 'Jejak', href: '#jejak' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

export function Navbar() {
  const { motionLevel } = useMotionPrefs();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [brandCompact, setBrandCompact] = useState(false);
  const [activeId, setActiveId] = useState('cocokkan');
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOrigin, setSheetOrigin] = useState('92% 30px');
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setBrandCompact(latest > 140);
    if (menuOpen || motionLevel === 'none') {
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

  function handleToggleMenu(e: React.MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setSheetOrigin(`${Math.round(rect.left + rect.width / 2)}px ${Math.round(rect.top + rect.height / 2)}px`);
    setMenuOpen((prev) => !prev);
  }

  return (
    <>
      <header className={`site-header ${hidden ? 'is-hidden' : ''}`}>
        <div className="container header-inner">
          {/* M1 target brand */}
          <a href="#top" className="brand-link">
            <span
              className="brand-mark"
              style={{
                transform: brandCompact ? 'scale(1)' : 'scale(0.96)',
                opacity: brandCompact ? 1 : 0.85,
              }}
            >
              {portfolioData.profile.name}
            </span>
            <span className="brand-handle">@{portfolioData.profile.handle}</span>
          </a>

          {/* Desktop inline nav with M13 sliding indicator */}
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
                      layoutId="nav-active-line"
                      className="nav-indicator"
                      transition={
                        motionLevel === 'none'
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* M9 Hamburger <-> X */}
          <button
            type="button"
            className="hamburger-btn"
            onClick={handleToggleMenu}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <m.line
                x1="3"
                y1="7"
                x2="17"
                y2="7"
                stroke="currentColor"
                strokeWidth="1.75"
                animate={menuOpen ? { y1: 10, y2: 10, rotate: 45 } : { y1: 7, y2: 7, rotate: 0 }}
                style={{ transformOrigin: '10px 10px' }}
                transition={{ duration: motionLevel === 'none' ? 0 : 0.2 }}
              />
              <m.line
                x1="3"
                y1="13"
                x2="17"
                y2="13"
                stroke="currentColor"
                strokeWidth="1.75"
                animate={menuOpen ? { y1: 10, y2: 10, rotate: -45 } : { y1: 13, y2: 13, rotate: 0 }}
                style={{ transformOrigin: '10px 10px' }}
                transition={{ duration: motionLevel === 'none' ? 0 : 0.2 }}
              />
            </svg>
          </button>
        </div>
      </header>

      {/* M9 Full-screen mobile sheet expanding circularly from button */}
      <AnimatePresence>
        {menuOpen && (
          <m.nav
            className="mobile-sheet"
            aria-label="Menu seluler"
            initial={
              motionLevel === 'none'
                ? false
                : { clipPath: `circle(0px at ${sheetOrigin})` }
            }
            animate={{ clipPath: `circle(150vmax at ${sheetOrigin})` }}
            exit={
              motionLevel === 'none'
                ? undefined
                : { clipPath: `circle(0px at ${sheetOrigin})` }
            }
            transition={{ duration: motionLevel === 'none' ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
