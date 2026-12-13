import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { getResumeAvailability } from "@/lib/resume";

export default function HomePage() {
  const resume = getResumeAvailability();

  return (
    <>
      <Navbar resume={resume} />
      <main id="main-content" className="flex-1">
        <HeroSection resume={resume} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection resume={resume} />
      </main>
      <Footer />
    </>
  );
}
