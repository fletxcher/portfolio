import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ExternalLinkIcon, GitBranchIcon } from "lucide-react"

import { CodeBlock } from "@/components/code-block"
import { buttonVariants } from "@/components/ui/button"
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
    <article className="flex w-full flex-col gap-8 py-10">
      <Link
        href="/projects"
        className="self-start text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeftIcon className="mr-1 inline size-4" />
        cd ../projects
      </Link>

      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full border border-primary/40 px-2.5 py-0.5 text-primary">
            {project.category}
          </span>
          <span>{formatDate(project.date)}</span>
          <span>·</span>
          <span>{project.readTime}</span>
        </div>
        <h1 className="glow-text text-4xl font-semibold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-lg leading-8 text-muted-foreground">{project.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span key={t} className="rounded bg-secondary px-2 py-1 text-xs text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        <p className="border-l-2 border-primary pl-3 text-sm text-muted-foreground">
          {project.highlight}
        </p>
      </header>

      <div className="flex flex-col gap-5 leading-7">
        {project.content.map((block, i) => {
          switch (block.type) {
            case "h2":
              return (
                <h2 key={i} className="mt-6 flex items-center gap-2 text-2xl font-semibold tracking-tight">
                  <span className="text-primary">##</span>
                  {block.text}
                </h2>
              )
            case "p":
              return (
                <p key={i} className="text-foreground/85">
                  {block.text}
                </p>
              )
            case "ul":
              return (
                <ul key={i} className="space-y-2 text-foreground/85">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-primary">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )
            case "code":
              return (
                <CodeBlock key={i} code={block.code} lang={block.lang} filename={block.filename} />
              )
          }
        })}
      </div>

      <footer className="mt-8 rounded-xl border bg-card p-6">
        <p className="text-sm text-muted-foreground">
          <span className="text-primary">$</span> open --project {project.slug}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {project.deployedUrl ? (
            <a
              href={project.deployedUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ size: "lg" })}
            >
              <ExternalLinkIcon /> View deployed project
            </a>
          ) : (
            <span
              className={buttonVariants({ size: "lg", variant: "secondary", className: "pointer-events-none opacity-60" })}
            >
              <ExternalLinkIcon /> Deployed link coming soon
            </span>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            <GitBranchIcon /> View on GitHub
          </a>
        </div>
      </footer>
    </article>
  )
}
