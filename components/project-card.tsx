import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { formatDate, type Project } from "@/lib/portfolio"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Card className="h-full transition-colors group-hover:bg-muted/40">
        <CardHeader>
          <CardDescription>
            {project.category} · {formatDate(project.date)}
          </CardDescription>
          <CardTitle className="text-lg">{project.title}</CardTitle>
          <CardAction>
            <Badge variant={project.status === "Deployed" ? "default" : "outline"}>
              {project.status}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {project.summary}
        </CardContent>
        <CardFooter className="mt-auto flex-wrap justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>
          <span className="flex items-center gap-1 text-sm font-medium">
            Read <ArrowUpRightIcon className="size-4" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  )
}
