import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { skillGroups } from "@/lib/portfolio"

export function SkillsSection() {
  return (
    <div className="grid gap-4 px-4 @xl/main:grid-cols-2 lg:px-6">
      {skillGroups.map((group) => (
        <Card key={group.name}>
          <CardHeader>
            <CardTitle>{group.name}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
