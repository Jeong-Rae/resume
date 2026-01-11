import { SectionHeader } from "./section-header"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    name: "E-Commerce Platform",
    role: "Full Stack Developer",
    period: "2023.06 ~ 2023.12",
    description:
      "Built a scalable e-commerce platform with React, Node.js, and Stripe integration. Handled 10,000+ transactions monthly.",
    link: "https://github.com/johndoe/ecommerce",
  },
  {
    name: "Real-time Chat Application",
    role: "Lead Developer",
    period: "2022.09 ~ 2023.02",
    description:
      "Developed a WebSocket-based chat application with end-to-end encryption and file sharing capabilities.",
    link: "https://github.com/johndoe/chat-app",
  },
]

export function ProjectsSection() {
  return (
    <section>
      <SectionHeader title="Projects" />
      <div className="mt-4 space-y-8">
        {projects.map((project, index) => (
          <div key={index}>
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
              <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
              <span className="text-sm text-muted-foreground">{project.period}</span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-primary">{project.role}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline"
              >
                View Project
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
