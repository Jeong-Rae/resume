import { SectionHeader } from "./section-header"

export function ContactSection() {
  return (
    <section>
      <SectionHeader title="Contact" />
      <div className="mt-4 border-l-2 border-primary pl-4">
        <p className="text-primary">{'"I\'m always open to discussing new opportunities and interesting projects!"'}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Feel free to reach out via{" "}
          <a href="mailto:john@example.com" className="text-primary hover:underline">
            john@example.com
          </a>
        </p>
      </div>
    </section>
  )
}
