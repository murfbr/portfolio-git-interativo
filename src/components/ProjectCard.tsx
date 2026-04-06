import { Link } from 'react-router-dom'
import { Star, GitFork, ExternalLink, Github } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { type Project } from '@/data/portfolio-data'
import { cn } from '@/lib/utils'

const languageColors: Record<string, string> = {
  TypeScript: 'bg-blue-500',
  JavaScript: 'bg-yellow-400',
  Python: 'bg-green-500',
  HTML: 'bg-orange-500',
  CSS: 'bg-blue-300',
}

interface ProjectCardProps {
  project: Project
  className?: string
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const dotColor = languageColors[project.language] || 'bg-gray-400'

  return (
    <Card className={cn('glass-card flex flex-col h-full overflow-hidden group', className)}>
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/projects/${project.id}`} className="hover:underline decoration-primary">
            <CardTitle className="text-xl line-clamp-1">{project.name}</CardTitle>
          </Link>
          <div className="flex gap-2">
            <a
              href={project.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
        <CardDescription className="line-clamp-2 h-10">{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="pb-4 flex-grow">
        <div className="flex flex-wrap gap-2">
          {project.topics.slice(0, 3).map((topic) => (
            <Badge key={topic} variant="secondary" className="text-xs">
              {topic}
            </Badge>
          ))}
          {project.topics.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{project.topics.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0 flex items-center justify-between text-sm text-muted-foreground border-t border-border/50 mt-auto p-4 bg-muted/20">
        <div className="flex items-center gap-1.5">
          <span className={cn('w-2.5 h-2.5 rounded-full', dotColor)} />
          <span>{project.language}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 hover:text-foreground transition-colors">
            <Star className="h-4 w-4" />
            <span>{project.stars}</span>
          </div>
          <div className="flex items-center gap-1 hover:text-foreground transition-colors">
            <GitFork className="h-4 w-4" />
            <span>{project.forks}</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
