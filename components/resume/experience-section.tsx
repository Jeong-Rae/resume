import { SectionHeader } from "./section-header"

const experiences = [
  {
    title: "Senior Full Stack Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    period: "2022.03 ~ Present",
    highlights: [
      "Led development of microservices architecture serving 1M+ daily users",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Mentored junior developers and conducted code reviews",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Remote",
    period: "2020.01 ~ 2022.02",
    highlights: [
      "Built React-based dashboard with real-time data visualization",
      "Developed RESTful APIs using Node.js and PostgreSQL",
      "Integrated third-party payment and authentication services",
    ],
  },
  {
    title: "Junior Developer",
    company: "Digital Agency",
    location: "New York, NY",
    period: "2018.06 ~ 2019.12",
    highlights: [
      "Created responsive web applications for various clients",
      "Collaborated with design team to implement pixel-perfect UIs",
    ],
  },
]

export function ExperienceSection() {
  return (
    <section>
      <SectionHeader title="Experience" />
      <div className="mt-4 space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="group">
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
              <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
              <span className="text-sm text-muted-foreground">{exp.period}</span>
            </div>
            <p className="mt-0.5 text-primary">
              {exp.company} · {exp.location}
            </p>
            <ul className="mt-3 space-y-1.5">
              {exp.highlights.map((highlight, hIndex) => (
                <li key={hIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
