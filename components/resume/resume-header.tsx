import Image from "next/image"
import { Mail, Phone, Github, Globe } from "lucide-react"

export function ResumeHeader() {
  return (
    <header className="space-y-6">
      <div className="flex items-start gap-6">
        <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-muted md:h-32 md:w-32">
          <Image src="/professional-headshot.png" alt="Profile photo" fill className="object-cover" priority />
        </div>

        <div className="flex flex-col gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">John Doe</h1>
            <p className="text-sm font-medium text-primary">Full Stack Developer</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <a
              href="mailto:john@example.com"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              john@example.com
            </a>
            <span className="text-border">|</span>
            <a href="tel:+1234567890" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Phone className="h-3.5 w-3.5" />
              +1 (234) 567-890
            </a>
            <span className="text-border hidden sm:inline">|</span>
            <a
              href="https://github.com/johndoe"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              github.com/johndoe
            </a>
            <span className="text-border hidden sm:inline">|</span>
            <a
              href="https://johndoe.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Globe className="h-3.5 w-3.5" />
              johndoe.dev
            </a>
          </div>
        </div>
      </div>

      <div className="border-l-2 border-primary pl-4">
        <p className="text-base leading-relaxed text-muted-foreground">
          Passionate about building scalable web applications and creating seamless user experiences through innovative
          technology solutions.
        </p>
      </div>
    </header>
  )
}
