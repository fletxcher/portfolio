import { experience } from "@/lib/portfolio"

export function ExperienceSection() {
  return (
    <ol className="relative ml-2 border-l">
      {experience.map((job) => (
        <li key={job.role} className="relative pb-8 pl-8 last:pb-0">
          <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-primary " />
          <p className="text-xs text-muted-foreground">{job.period}</p>
          <h3 className="mt-1 text-base font-semibold">
            {job.role} <span className="text-primary">@ {job.company}</span>
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {job.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="text-primary">›</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
