import { useState } from 'react';
import { portfolioData, RoleId } from './data/portfolio';
import { MotionLevel, MotionProvider, useMotionPrefs } from './components/MotionProvider';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectList } from './components/ProjectList';
import { Experience } from './components/Experience';
import { ContactSection } from './components/ContactSection';
import { BrandLogo } from './components/BrandLogo';

const motionChoices: { value: MotionLevel; label: string }[] = [
  { value: 'full', label: 'Penuh' },
  { value: 'lite', label: 'Ringan' },
  { value: 'none', label: 'Mati' },
];

function PortfolioShell() {
  const { motionLevel, setMotionLevel } = useMotionPrefs();
  const [selectedRole, setSelectedRole] = useState<RoleId | null>(null);
  const [prefilledMessage, setPrefilledMessage] = useState('');

  function handleWriteMessage(template: string) {
    setPrefilledMessage(template);
    document
      .getElementById('kontak')
      ?.scrollIntoView({ behavior: motionLevel === 'none' ? 'auto' : 'smooth' });
  }

  return (
    <>
      <Navbar />

      <main>
        <Hero
          selectedRole={selectedRole}
          onSelectRole={setSelectedRole}
          onWriteMessage={handleWriteMessage}
        />
        <ProjectList selectedRole={selectedRole} />
        <Experience />
        <ContactSection prefilledMessage={prefilledMessage} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-brand">
            <BrandLogo size={22} />
            <span>
              &copy; {new Date().getFullYear()} {portfolioData.profile.name}
            </span>
          </span>

          <div
            className="motion-switch-group"
            role="group"
            aria-label="Pengaturan gerak"
            data-nsd-proposed="true"
          >
            {motionChoices.map((choice) => (
              <button
                key={choice.value}
                type="button"
                className="motion-switch-btn"
                aria-pressed={motionLevel === choice.value}
                onClick={() => setMotionLevel(choice.value)}
              >
                {choice.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}

export function App() {
  return (
    <MotionProvider>
      <PortfolioShell />
    </MotionProvider>
  );
}

export default App;
