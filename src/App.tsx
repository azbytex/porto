import { useState } from 'react';
import { portfolioData, RoleId } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RoleMatch } from './components/RoleMatch';
import { ProjectLedger } from './components/ProjectLedger';
import { Experience } from './components/Experience';
import { ContactSection } from './components/ContactSection';

export function App() {
  const [selectedRole, setSelectedRole] = useState<RoleId>('frontend');
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const activeRoleOption =
    portfolioData.roleOptions.find((opt) => opt.id === selectedRole) ??
    portfolioData.roleOptions[0];

  function handleUseTemplate(template: string) {
    setPrefilledMessage(template);
    document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <RoleMatch
          selectedRole={selectedRole}
          onChangeRole={setSelectedRole}
          onUseTemplate={handleUseTemplate}
        />
        <ProjectLedger highlightedIds={activeRoleOption.matchedProjectIds} />
        <Experience />
        <ContactSection prefilledMessage={prefilledMessage} />
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} {portfolioData.profile.name}</p>
        </div>
      </footer>
    </>
  );
}

export default App;
