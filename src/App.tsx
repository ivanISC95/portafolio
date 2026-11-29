import { useEffect } from 'react';
import { Navbar } from './components/Navbar/Navbar';
import { NAV_ITEMS } from './data/navigation';
import { usePortfolioStore } from './store/usePortfolioStore';
import { AboutSection } from './sections/AboutSection/AboutSection';
import { ContactSection } from './sections/ContactSection/ContactSection';
import { ExperienceSection } from './sections/ExperienceSection/ExperienceSection';
import { HeroSection } from './sections/HeroSection/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection/SkillsSection';

const SECTION_IDS = [
  'inicio',
  'sobre-mi',
  'proyectos',
  'experiencia',
  'habilidades',
  'contacto',
];

export default function App() {
  const setActiveSection = usePortfolioStore((state) => state.setActiveSection);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        // Activa la sección cuando entra en la franja superior-central del viewport
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <div className="app-layout">
      <Navbar brandName="José Iván Pérez" items={NAV_ITEMS} />

      <main className="app-main">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  );
}