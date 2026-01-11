import { ResumeHeader } from "@/components/resume/resume-header"
import { AboutSection } from "@/components/resume/about-section"
import { ExperienceSection } from "@/components/resume/experience-section"
import { EducationSection } from "@/components/resume/education-section"
import { SkillsSection } from "@/components/resume/skills-section"
import { ProjectsSection } from "@/components/resume/projects-section"
import { ContactSection } from "@/components/resume/contact-section"

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 md:px-8 md:py-12">
        <ResumeHeader />
        <div className="mt-8 space-y-12">
          <AboutSection />
          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </div>
      </div>
    </main>
  )
}
