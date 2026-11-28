import Link from "next/link"

import { formatDate, type Project } from "@/lib/portfolio"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lg hover:shadow-black/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <div>
        <p className="text-xs text-muted-foreground">
          {project.category} · {formatDate(project.date)}
        </p>
        <div className="mt-1 flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold group-hover:text-primary">
            {project.title}
          </h3>
          <span className="shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] text-muted-foreground">
            {project.status === "Deployed" ? (
              <span className="text-primary">● </span>
            ) : null}
            {project.status.toLowerCase()}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{project.summary}</p>
      </div>
      <p className="text-xs text-muted-foreground">{project.highlight}</p>
      <div className="mt-auto flex flex-col gap-3 border-t pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span key={t} className="rounded bg-secondary px-1.5 py-0.5 text-[11px] text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        <span className="text-xs text-primary transition-transform group-hover:translate-x-1 self-end">
          read →
        </span>
      </div>
    </Link>
  )
}
