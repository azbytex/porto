import { portfolioData } from './data/portfolio';
import { MotionProvider } from './components/MotionProvider';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectList } from './components/ProjectList';
import { Experience } from './components/Experience';
import { ContactSection } from './components/ContactSection';
import { BrandLogo } from './components/BrandLogo';

function PortfolioShell() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <ProjectList />
        <Experience />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-brand">
            <BrandLogo size={22} />
            <span>
              &copy; {new Date().getFullYear()} {portfolioData.profile.name}
            </span>
          </span>

          <div className="footer-links">
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={portfolioData.profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a href={`mailto:${portfolioData.profile.email}`}>Email</a>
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
