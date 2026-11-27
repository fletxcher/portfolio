import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { experience } from "@/lib/portfolio"

export function ExperienceSection() {
  return (
    <div className="grid gap-4 px-4 @3xl/main:grid-cols-2 lg:px-6">
      {experience.map((job) => (
        <Card key={job.role}>
          <CardHeader>
            <CardDescription>
              {job.company} · {job.period}
            </CardDescription>
            <CardTitle>{job.role}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="ml-4 list-disc space-y-1.5 text-sm text-muted-foreground">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
