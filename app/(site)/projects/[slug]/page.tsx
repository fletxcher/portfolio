import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ExternalLinkIcon, GitBranchIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { formatDate, getProject, projects } from "@/lib/portfolio"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const project = getProject(slug)
  return project
    ? { title: project.title, description: project.summary }
    : {}
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params
  const project = getProject(slug)
  if (!project) notFound()

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 md:py-10 lg:px-6">
      <Link
        href="/projects"
        className={buttonVariants({ variant: "ghost", size: "sm", className: "self-start -ml-2" })}
      >
        <ArrowLeftIcon /> All projects
      </Link>

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Badge variant="outline">{project.category}</Badge>
          <span>{formatDate(project.date)}</span>
          <span>·</span>
          <span>{project.readTime}</span>
        </div>
        <h2 className="text-4xl font-semibold tracking-tight">{project.title}</h2>
        <p className="text-lg text-muted-foreground">{project.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </div>
      </header>

      <Separator />

      <div className="flex flex-col gap-4 leading-7">
        {project.content.map((block, i) => {
          switch (block.type) {
            case "h2":
              return (
                <h3 key={i} className="mt-4 text-2xl font-semibold tracking-tight">
                  {block.text}
                </h3>
              )
            case "p":
              return <p key={i}>{block.text}</p>
            case "ul":
              return (
                <ul key={i} className="ml-6 list-disc space-y-1.5">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )
            case "code":
              return (
                <figure key={i} className="overflow-hidden rounded-lg border bg-muted/40">
                  <figcaption className="flex items-center justify-between border-b px-4 py-2 font-mono text-xs text-muted-foreground">
                    <span>{block.filename ?? block.lang}</span>
                    <span>{block.lang}</span>
                  </figcaption>
                  <pre className="overflow-x-auto p-4 text-sm leading-6">
                    <code className="font-mono">{block.code}</code>
                  </pre>
                </figure>
              )
          }
        })}
      </div>

      <Separator className="mt-4" />

      <footer className="flex flex-col gap-3">
        <h3 className="text-lg font-semibold">Check it out</h3>
        <div className="flex flex-wrap gap-3">
          {project.deployedUrl ? (
            <a
              href={project.deployedUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants()}
            >
              <ExternalLinkIcon /> View deployed project
            </a>
          ) : (
            <span
              className={buttonVariants({ variant: "secondary", className: "pointer-events-none opacity-60" })}
            >
              <ExternalLinkIcon /> Deployed link coming soon
            </span>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "outline" })}
          >
            <GitBranchIcon /> View on GitHub
          </a>
        </div>
      </footer>
    </article>
  )
}
