import type { Metadata } from "next"

import { ProjectCard } from "@/components/project-card"
import { projects } from "@/lib/portfolio"

export const metadata: Metadata = { title: "Projects" }

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-8 py-10">
      <div>
        <p className="text-sm text-muted-foreground">
          <span className="text-primary">$</span> ls ~/projects
        </p>
        <h1 className="glow-text mt-2 text-4xl font-semibold tracking-tight">
          Projects
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Write-ups of what I built, how it works, and what I learned.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  )
}
