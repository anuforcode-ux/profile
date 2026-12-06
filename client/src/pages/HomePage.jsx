import { CustomCursor } from '../components/common/CustomCursor';
import { Footer } from '../components/common/Footer';
import { Navbar } from '../components/common/Navbar';
import { ScrollProgress } from '../components/common/ScrollProgress';
import { AboutSection } from '../components/sections/AboutSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { EducationSection } from '../components/sections/EducationSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';

export function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#080B14] text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#080B14]"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
