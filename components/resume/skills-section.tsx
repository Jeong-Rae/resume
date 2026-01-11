import { SectionHeader } from "./section-header"

const skillCategories = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "Python", "Go", "GraphQL"],
  },
  {
    category: "Database",
    skills: ["PostgreSQL", "MongoDB", "Redis", "MySQL"],
  },
  {
    category: "DevOps",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Terraform"],
  },
]

export function SkillsSection() {
  return (
    <section>
      <SectionHeader title="Skills" />
      <div className="mt-4 grid grid-cols-2 gap-6 md:grid-cols-4">
        {skillCategories.map((cat, index) => (
          <div key={index}>
            <h3 className="font-semibold text-foreground">{cat.category}</h3>
            <ul className="mt-2 space-y-1.5">
              {cat.skills.map((skill, sIndex) => (
                <li key={sIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
