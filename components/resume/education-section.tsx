import { SectionHeader } from "./section-header"

const education = [
  {
    school: "University of Technology",
    degree: "M.S. Computer Science",
    gpa: "3.8",
    period: "2016.09 ~ 2018.05",
  },
  {
    school: "State University",
    degree: "B.S. Software Engineering",
    gpa: "3.6",
    period: "2012.09 ~ 2016.05",
  },
]

export function EducationSection() {
  return (
    <section>
      <SectionHeader title="Education" />
      <div className="mt-4 space-y-6">
        {education.map((edu, index) => (
          <div key={index}>
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
              <div className="flex items-baseline gap-2">
                <h3 className="text-lg font-semibold text-foreground">{edu.school}</h3>
                <span className="text-sm text-muted-foreground">({edu.gpa})</span>
              </div>
              <span className="text-sm text-muted-foreground">{edu.period}</span>
            </div>
            <p className="mt-0.5 text-muted-foreground">{edu.degree}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
