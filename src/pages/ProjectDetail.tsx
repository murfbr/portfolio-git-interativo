import { useParams, Link, Navigate } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  FileCode2,
  Github,
  Scale,
  Star,
  ExternalLink,
  GitCommit,
  ShieldAlert,
  ShieldCheck,
  Info,
  Activity,
  Archive,
  Clock,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { projectsData, type MaintenanceStatus } from '@/data/portfolio-data'
import { cn } from '@/lib/utils'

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

const ProjectDetail = () => {
  const { id } = useParams()
  const project = projectsData.find((p) => p.id === id)

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(project.updatedAt))

  const StatusIcon = statusConfig[project.maintenanceStatus].icon
  const statusCfg = statusConfig[project.maintenanceStatus]

  return (
    <div className="container py-10 md:py-16 animate-fade-in">
      <Button
        asChild
        variant="ghost"
        className="mb-8 -ml-4 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
      >
        <Link to="/projects">
          <ArrowLeft className="mr-2 h-4 w-4" />
          cd ..
        </Link>
      </Button>

      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1 space-y-10">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
              <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground">
                <span className="text-primary font-light mr-2">/</span>
                {project.name}
              </h1>
              <div className="flex gap-2">
                <span
                  className={cn(
                    'text-xs px-3 py-1 border flex items-center gap-1.5 rounded-sm font-semibold',
                    statusCfg.bg,
                    statusCfg.color,
                  )}
                >
                  <StatusIcon className="h-4 w-4" />
                  {statusCfg.label}
                </span>
                <Badge className="text-xs bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 rounded-sm">
                  {project.language}
                </Badge>
              </div>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-4">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent hover:border-primary/50 shadow-sm rounded-sm"
            >
              <a href={project.html_url} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" />
                Inspect Repository
              </a>
            </Button>
            {project.homepage && (
              <Button
                asChild
                variant="outline"
                className="gap-2 border-primary/30 hover:border-primary hover:text-primary hover:bg-primary/10 rounded-sm"
              >
                <a href={project.homepage} target="_blank" rel="noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Live Deployment
                </a>
              </Button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Maintenance Logs */}
            <Card className="glass-card overflow-hidden border-border/50 rounded-sm">
              <CardHeader className="bg-muted/10 border-b border-border/50 pb-3">
                <CardTitle className="text-base flex items-center gap-2 text-foreground">
                  <GitCommit className="h-4 w-4 text-primary" />
                  Maintenance Log
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border/50">
                  {project.maintenanceLogs.map((log, i) => (
                    <div key={i} className="p-4 hover:bg-muted/5 transition-colors">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-primary font-semibold">{log.version}</span>
                        <span className="text-[10px] text-muted-foreground">{log.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{log.description}</p>
                    </div>
                  ))}
                  {project.maintenanceLogs.length === 0 && (
                    <div className="p-6 text-center text-sm text-muted-foreground">
                      No recent logs.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Security Audits */}
            <Card className="glass-card overflow-hidden border-border/50 rounded-sm">
              <CardHeader className="bg-muted/10 border-b border-border/50 pb-3">
                <CardTitle className="text-base flex items-center gap-2 text-foreground">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Security Audits
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border/50">
                  {project.securityAudits.map((audit, i) => (
                    <div key={i} className="p-4 hover:bg-muted/5 transition-colors">
                      <div className="flex justify-between items-center mb-2">
                        <span
                          className={cn(
                            'text-xs font-semibold px-2 py-0.5 rounded-sm border',
                            audit.status === 'Passed'
                              ? 'text-green-500 bg-green-500/10 border-green-500/20'
                              : audit.status === 'Warning'
                                ? 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'
                                : 'text-red-500 bg-red-500/10 border-red-500/20',
                          )}
                        >
                          {audit.status.toUpperCase()}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{audit.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-start gap-2">
                        {audit.status === 'Passed' ? (
                          <ShieldCheck className="h-4 w-4 shrink-0 text-green-500/70" />
                        ) : audit.status === 'Warning' ? (
                          <Info className="h-4 w-4 shrink-0 text-yellow-500/70" />
                        ) : (
                          <ShieldAlert className="h-4 w-4 shrink-0 text-red-500/70" />
                        )}
                        {audit.findings}
                      </p>
                    </div>
                  ))}
                  {project.securityAudits.length === 0 && (
                    <div className="p-6 text-center text-sm text-muted-foreground">
                      No audits recorded.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="glass-card overflow-hidden border-border/50 rounded-sm">
            <CardHeader className="bg-muted/10 border-b border-border/50 pb-4">
              <CardTitle className="text-base flex items-center gap-2">
                <FileCode2 className="h-4 w-4 text-muted-foreground" />
                README.md
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 md:p-8 font-mono text-sm leading-relaxed text-muted-foreground">
              <div
                dangerouslySetInnerHTML={{
                  __html: project.readme
                    .replace(/\n/g, '<br/>')
                    .replace(
                      /# (.*?)<br\/>/g,
                      '<h1 class="text-2xl font-bold text-foreground mb-4">$1</h1>',
                    )
                    .replace(
                      /## (.*?)<br\/>/g,
                      '<h2 class="text-xl font-semibold text-foreground mt-6 mb-3">$1</h2>',
                    )
                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>')
                    .replace(
                      /`([^`]+)`/g,
                      '<code class="bg-muted px-1.5 py-0.5 rounded-sm text-primary">$1</code>',
                    ),
                }}
              />
            </CardContent>
          </Card>
        </div>

        <div className="w-full lg:w-80 flex flex-col gap-6">
          <Card className="glass-card rounded-sm border-border/50">
            <CardHeader className="pb-3 border-b border-border/50 bg-muted/5">
              <CardTitle className="text-sm">METADATA</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Star className="h-3 w-3" /> STARS
                </span>
                <span className="font-medium text-foreground">{project.stars}</span>
              </div>
              <Separator className="bg-border/50" />
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-3 w-3" /> LAST_UPDATED
                </span>
                <span className="font-medium text-foreground">{formattedDate}</span>
              </div>
              <Separator className="bg-border/50" />
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Scale className="h-3 w-3" /> LICENSE
                </span>
                <span className="font-medium text-foreground">MIT</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card rounded-sm border-border/50">
            <CardHeader className="pb-3 border-b border-border/50 bg-muted/5">
              <CardTitle className="text-sm">TAGS_&_TOPICS</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2 pt-4">
              {project.topics.map((topic) => (
                <Badge
                  key={topic}
                  variant="outline"
                  className="text-[10px] rounded-sm border-primary/20 bg-background hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors cursor-default font-normal"
                >
                  {topic}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
