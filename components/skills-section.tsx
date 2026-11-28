import { skillGroups } from "@/lib/portfolio"

export function SkillsSection() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {skillGroups.map((group) => (
        <div key={group.name} className="rounded-xl border bg-card p-5 md:last:odd:col-span-2">
          <p className="text-xs text-muted-foreground">
            <span className="text-primary">$</span> ls ./{group.name.toLowerCase().replace(/[^a-z]+/g, "-")}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-primary/25 bg-primary/5 px-2.5 py-1 text-xs text-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
