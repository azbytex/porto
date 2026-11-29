import { useState } from 'react';
import { m } from 'motion/react';
import { portfolioData, RoleId } from './data/portfolio';
import { MotionLevel, MotionProvider, useMotionPrefs } from './components/MotionProvider';
import { FieldLayer } from './components/FieldLayer';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RoleMatch } from './components/RoleMatch';
import { ProjectStory } from './components/ProjectStory';
import { Experience } from './components/Experience';
import { ContactSection } from './components/ContactSection';

const motionChoices: { value: MotionLevel; label: string }[] = [
  { value: 'full', label: 'Penuh' },
  { value: 'lite', label: 'Ringan' },
  { value: 'none', label: 'Mati' },
];

function PortfolioShell() {
  const { motionLevel, setMotionLevel, theme, toggleTheme } = useMotionPrefs();
  const [selectedRole, setSelectedRole] = useState<RoleId>('frontend');
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const activeRoleOption =
    portfolioData.roleOptions.find((opt) => opt.id === selectedRole) ??
    portfolioData.roleOptions[0];

  function handleUseTemplate(template: string) {
    setPrefilledMessage(template);
    document
      .getElementById('kontak')
      ?.scrollIntoView({ behavior: motionLevel === 'none' ? 'auto' : 'smooth' });
  }

  return (
    <>
      <FieldLayer />
      <div className="app-root">
        <Navbar />

        <main>
          <Hero />
          <RoleMatch
            selectedRole={selectedRole}
            onChangeRole={setSelectedRole}
            onUseTemplate={handleUseTemplate}
          />
          <ProjectStory highlightedIds={activeRoleOption.matchedProjectIds} />
          <Experience />
          <ContactSection prefilledMessage={prefilledMessage} />
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <span>
              &copy; {new Date().getFullYear()} {portfolioData.profile.name}
            </span>

            <div className="footer-controls">
              {/* M16: Motion level selector (proposed control in DESIGN.md 10) */}
              <div
                className="motion-switch-group"
                role="group"
                aria-label="Pengaturan gerak"
                data-nsd-proposed="true"
              >
                {motionChoices.map((choice) => {
                  const pressed = motionLevel === choice.value;
                  return (
                    <button
                      key={choice.value}
                      type="button"
                      className="motion-switch-btn"
                      aria-pressed={pressed}
                      onClick={() => setMotionLevel(choice.value)}
                    >
                      {pressed && (
                        <m.span
                          layoutId="motion-switch-bg"
                          className="motion-switch-bg"
                          transition={
                            motionLevel === 'none'
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 34 }
                          }
                        />
                      )}
                      <span>{choice.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* M8: Circular theme toggle */}
              <button type="button" className="theme-btn" onClick={toggleTheme}>
                Tema: {theme === 'light' ? 'Terang' : 'Gelap'}
              </button>
            </div>
          </div>
        </footer>
      </div>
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
