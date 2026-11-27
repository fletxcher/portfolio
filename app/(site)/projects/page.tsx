import type { Metadata } from "next"

import { ProjectCard } from "@/components/project-card"
import { projects } from "@/lib/portfolio"

export const metadata: Metadata = { title: "Projects" }

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
        <p className="text-muted-foreground">
          Write-ups of what I built, how it works, and what I learned.
        </p>
      </div>
      <div className="grid gap-4 @3xl/main:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  )
}
