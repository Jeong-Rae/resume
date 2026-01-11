import { SectionHeader } from "./section-header"

export function AboutSection() {
  return (
    <section>
      <SectionHeader title="About" />
      <div className="mt-4 space-y-3 text-muted-foreground">
        <p className="leading-relaxed">
          Full Stack Developer with 5+ years of experience building modern web applications. Specialized in React,
          Node.js, and cloud technologies. Proven track record of delivering high-quality solutions that drive business
          growth.
        </p>
        <p className="leading-relaxed">
          I thrive in collaborative environments and enjoy tackling complex problems with elegant, maintainable code.
          Currently focused on building scalable microservices and improving developer experience.
        </p>
      </div>
    </section>
  )
}
