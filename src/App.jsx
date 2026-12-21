import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-dvh overflow-x-clip bg-[var(--paper)] text-[var(--ink)] selection:bg-[#0B1026] selection:text-[#FFD43B]">
      <div className="scroll-progress-bar" aria-hidden="true" />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
      </main>
      <ContactFooter />
    </div>
  );
}
