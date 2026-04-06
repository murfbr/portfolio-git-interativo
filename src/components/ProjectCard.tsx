import { Link } from 'react-router-dom'
import {
  Star,
  GitFork,
  ExternalLink,
  Github,
  Activity,
  ShieldCheck,
  Clock,
  Archive,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { type Project, type MaintenanceStatus } from '@/data/portfolio-data'
import { cn } from '@/lib/utils'

const languageColors: Record<string, string> = {
  TypeScript: 'text-blue-500',
  JavaScript: 'text-yellow-500',
  Python: 'text-green-500',
  Go: 'text-cyan-500',
  PHP: 'text-indigo-500',
  HTML: 'text-orange-500',
  CSS: 'text-blue-400',
  React: 'text-sky-400',
  'Node.js': 'text-green-600',
}

const statusConfig: Record<
  MaintenanceStatus,
  { icon: any; color: string; bg: string; label: string }
> = {
  Active: {
    icon: Activity,
    color: 'text-green-500',
    bg: 'bg-green-500/10 border-green-500/20',
    label: 'Active',
  },
  Stable: {
    icon: ShieldCheck,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10 border-blue-500/20',
    label: 'Stable',
  },
  Updating: {
    icon: Clock,
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/10 border-yellow-500/20',
    label: 'Updating',
  },
  Archived: {
    icon: Archive,
    color: 'text-muted-foreground',
    bg: 'bg-muted border-border',
    label: 'Archived',
  },
}

interface ProjectCardProps {
  project: Project
  className?: string
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const langColor = languageColors[project.language] || 'text-muted-foreground'
  const StatusIcon = statusConfig[project.maintenanceStatus].icon
  const statusCfg = statusConfig[project.maintenanceStatus]

  return (
    <Card
      className={cn('glass-card flex flex-col h-full overflow-hidden group rounded-2xl', className)}
    >
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start mb-3 gap-2">
          <Link
            to={`/projects/${project.id}`}
            className="hover:text-primary transition-colors flex-1"
          >
            <CardTitle className="text-xl line-clamp-1 font-semibold tracking-tight">
              {project.name}
            </CardTitle>
          </Link>
          <div className="flex gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <a
              href={project.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <Github className="h-4 w-4" />
            </a>
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-1"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <span
            className={cn(
              'text-[11px] px-2 py-0.5 rounded-full border flex items-center gap-1.5 font-medium',
              statusCfg.bg,
              statusCfg.color,
            )}
          >
            <StatusIcon className="h-3 w-3" />
            {statusCfg.label}
          </span>
        </div>

        <CardDescription className="line-clamp-2 text-sm leading-relaxed min-h-[2.5rem] mt-2 text-muted-foreground">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="py-4 flex-grow">
        <div className="flex flex-wrap gap-2">
          {project.topics.slice(0, 3).map((topic) => (
            <Badge
              key={topic}
              variant="secondary"
              className="text-[11px] bg-secondary/60 text-secondary-foreground hover:bg-secondary font-medium rounded-md px-2 py-0.5 transition-colors"
            >
              {topic}
            </Badge>
          ))}
          {project.topics.length > 3 && (
            <Badge
              variant="secondary"
              className="text-[11px] bg-secondary/60 text-muted-foreground font-medium rounded-md px-2 py-0.5"
            >
              +{project.topics.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-4 flex items-center justify-between text-sm text-muted-foreground border-t border-border/40 pb-4">
        <div className="flex items-center gap-2">
          <div className={cn('w-2.5 h-2.5 rounded-full bg-current', langColor)} />
          <span className="font-medium">{project.language}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Star className="h-4 w-4" />
            <span className="text-xs font-medium">{project.stars}</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <GitFork className="h-4 w-4" />
            <span className="text-xs font-medium">{project.forks}</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
