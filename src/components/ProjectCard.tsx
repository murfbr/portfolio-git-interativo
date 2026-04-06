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
  TypeScript: 'text-blue-400',
  JavaScript: 'text-yellow-400',
  Python: 'text-green-500',
  Go: 'text-cyan-400',
  PHP: 'text-indigo-400',
  HTML: 'text-orange-500',
  CSS: 'text-blue-300',
}

const statusConfig: Record<
  MaintenanceStatus,
  { icon: any; color: string; bg: string; label: string }
> = {
  Active: {
    icon: Activity,
    color: 'text-green-500',
    bg: 'bg-green-500/10 border-green-500/20',
    label: 'ACTIVE',
  },
  Stable: {
    icon: ShieldCheck,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10 border-blue-500/20',
    label: 'STABLE',
  },
  Updating: {
    icon: Clock,
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/10 border-yellow-500/20',
    label: 'UPDATING',
  },
  Archived: {
    icon: Archive,
    color: 'text-muted-foreground',
    bg: 'bg-muted border-border',
    label: 'ARCHIVED',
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
    <Card className={cn('glass-card flex flex-col h-full overflow-hidden group', className)}>
      <CardHeader className="pb-4 border-b border-border/30 bg-muted/10">
        <div className="flex justify-between items-start mb-3 gap-2">
          <Link
            to={`/projects/${project.id}`}
            className="hover:text-primary transition-colors flex-1"
          >
            <CardTitle className="text-lg line-clamp-1 font-mono tracking-tight flex items-center gap-2">
              <span className="text-primary font-light">/</span>
              {project.name}
            </CardTitle>
          </Link>
          <div className="flex gap-2 shrink-0">
            <a
              href={project.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <span
            className={cn(
              'text-[10px] px-2 py-0.5 border flex items-center gap-1.5 font-mono',
              statusCfg.bg,
              statusCfg.color,
            )}
          >
            <StatusIcon className="h-3 w-3" />
            status: "{statusCfg.label.toLowerCase()}"
          </span>
          <span className="text-[10px] text-muted-foreground border border-border/50 px-2 py-0.5 bg-background/50 font-mono">
            v: "{project.maintenanceLogs.length > 0 ? project.maintenanceLogs[0].version : '1.0.0'}"
          </span>
        </div>

        <CardDescription className="line-clamp-2 text-sm leading-relaxed min-h-[2.5rem] mt-2">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="py-4 flex-grow">
        <div className="flex flex-wrap gap-2 font-mono">
          {project.topics.slice(0, 3).map((topic) => (
            <Badge
              key={topic}
              variant="outline"
              className="text-[10px] bg-transparent border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 font-normal rounded-sm"
            >
              "{topic}"
            </Badge>
          ))}
          {project.topics.length > 3 && (
            <Badge
              variant="outline"
              className="text-[10px] bg-transparent border-border text-muted-foreground font-normal rounded-sm"
            >
              +{project.topics.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0 flex items-center justify-between text-xs text-muted-foreground border-t border-border/50 p-4 bg-muted/5">
        <div className="flex items-center gap-2">
          <span className={cn('font-medium', langColor)}>{project.language}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 hover:text-foreground transition-colors">
            <Star className="h-3 w-3" />
            <span>{project.stars}</span>
          </div>
          <div className="flex items-center gap-1 hover:text-foreground transition-colors">
            <GitFork className="h-3 w-3" />
            <span>{project.forks}</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
