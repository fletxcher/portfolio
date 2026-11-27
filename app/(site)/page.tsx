import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { ExperienceSection } from "@/components/experience-section"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { ProjectCard } from "@/components/project-card"
import { SectionCards } from "@/components/section-cards"
import { SkillsSection } from "@/components/skills-section"
import { buttonVariants } from "@/components/ui/button"
import { profile, projects } from "@/lib/portfolio"

export default function Page() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <section className="flex flex-col gap-2 px-4 lg:px-6">
        <p className="text-sm text-muted-foreground">
          {profile.role} · {profile.school}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight">
          Hi, I&apos;m {profile.name}
        </h2>
        <p className="max-w-2xl text-muted-foreground">{profile.tagline}</p>
      </section>

      <SectionCards />

      <div className="px-4 lg:px-6">
        <ChartAreaInteractive />
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="px-4 text-lg font-semibold lg:px-6">Experience</h2>
        <ExperienceSection />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="px-4 text-lg font-semibold lg:px-6">Skills</h2>
        <SkillsSection />
      </section>

      <section className="flex flex-col gap-3 px-4 lg:px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Featured Projects</h2>
          <Link
            href="/projects"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            View all <ArrowRightIcon />
          </Link>
        </div>
        <div className="grid gap-4 @3xl/main:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
