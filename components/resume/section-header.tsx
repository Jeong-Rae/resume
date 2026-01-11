interface SectionHeaderProps {
  title: string
}

export function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px w-6 bg-primary" />
      <h2 className="text-lg font-semibold uppercase tracking-wide text-foreground">{title}</h2>
    </div>
  )
}
