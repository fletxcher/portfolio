import Link from "next/link"

import { ExperienceSection } from "@/components/experience-section"
import { ProjectCard } from "@/components/project-card"
import { SkillsSection } from "@/components/skills-section"
import { buttonVariants } from "@/components/ui/button"
import { profile, projects } from "@/lib/portfolio"

function Heading({ children, id }: { children: string; id?: string }) {
  return (
    <h2 id={id} className="mb-4 flex items-center gap-3 text-lg font-semibold">
      <span className="text-primary">#</span>
      {children}
      <span className="h-px flex-1 bg-border" />
    </h2>
  )
}

export default function Page() {
  return (
    <div className="flex flex-col gap-14 py-10">
      <section className="overflow-hidden rounded-xl border bg-[oklch(0.11_0.004_80)] shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 border-b px-4 py-2.5 text-xs text-muted-foreground">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-foreground/20" />
            <span className="size-2.5 rounded-full bg-foreground/20" />
            <span className="size-2.5 rounded-full bg-foreground/20" />
          </span>
          fletcher@ucf: ~
        </div>
        <div className="space-y-5 p-6 text-sm sm:p-8 sm:text-base">
          <div>
            <p className="text-muted-foreground">
              <span className="text-primary">$</span> whoami
            </p>
            <h1 className="glow-text mt-2 text-4xl font-semibold tracking-tight sm:text-6xl">
              {profile.name}
            </h1>
          </div>
          <div>
            <p className="text-muted-foreground">
              <span className="text-primary">$</span> cat info.txt
            </p>
            <p className="mt-2 text-muted-foreground">
              {profile.role} @ {profile.school}
              <br />
              Combustion R&amp;D Intern @ Siemens Energy
              <br />
              GPA {profile.gpa} · Expected {profile.graduation}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/projects" className={buttonVariants({ size: "lg" })}>
              ./view-projects →
            </Link>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              github ↗
            </a>
          </div>
        </div>
      </section>

      <section>
        <Heading>experience</Heading>
        <ExperienceSection />
      </section>

      <section>
        <Heading>skills</Heading>
        <SkillsSection />
      </section>

      <section>
        <Heading>projects</Heading>
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
