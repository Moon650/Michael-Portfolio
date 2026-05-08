import { ThemeToggle } from '@/Component/ThemeToggle'
import { StartBackground } from '@/Component/StartBackground'
import { Navbar } from '@/Component/Navbar'
import { HeroSection } from '@/Component/HeroSection'
import { AboutSection } from '../Component/AboutSection';
import { SkillsSection } from '../Component/SkillsSection';
import { ProjectsSection } from '../Component/ProjectsSection';
import { ContactSection } from '../Component/ContactSection';
import { Footer } from '../Component/Footer';


export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        { /* Theme Toggle Button */ }
        <ThemeToggle />

        {/* Background Effects */}
        <StartBackground />

        {/*Navbar */}
        <Navbar />

        {/* Main Content */}
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        < Footer />
    </div>
  )
};