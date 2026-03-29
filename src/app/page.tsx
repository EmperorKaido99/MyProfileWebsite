import HeroSection from '@/components/hero/HeroSection'
import { ProjectsSection } from '@/components/projects/ProjectsSection'
import AboutSection from '@/components/about/AboutSection'
import SkillsSection from '@/components/skills/SkillsSection'
import { ContactSection } from '@/components/contact/ContactSection'

export default function Home() {
  return (
    <>
      <HeroSection />

      <ProjectsSection />

      <AboutSection />

      <SkillsSection />

      <ContactSection />
    </>
  )
}
