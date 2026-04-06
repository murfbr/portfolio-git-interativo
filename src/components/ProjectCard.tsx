import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { type Project } from '@/data/portfolio-data'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  className?: string
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Card
      className={cn(
        'glass-card flex flex-col h-full group rounded-3xl relative overflow-hidden bg-gradient-to-b from-card/40 to-card/10 border-border/40 hover:border-border/80',
        className,
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <CardHeader className="pb-4 relative z-10 px-8 pt-10">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <CardTitle className="text-2xl font-semibold tracking-tight text-foreground group-hover:text-foreground/90 transition-colors">
              {project.name}
            </CardTitle>
          </div>
          <Link
            to={`/projects/${project.id}`}
            className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground group-hover:bg-foreground group-hover:text-background transition-all duration-300 shrink-0 -mt-2 -mr-2"
          >
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>

        <CardDescription className="text-base leading-relaxed text-muted-foreground font-light pt-2">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-auto px-8 pb-10 pt-4 relative z-10">
        <div className="h-[1px] w-full bg-border/40 mb-6 group-hover:bg-border/60 transition-colors duration-300" />
        <Link
          to={`/projects/${project.id}`}
          className="text-sm font-medium text-foreground hover:text-foreground/80 transition-colors flex items-center"
        >
          Explore Case Study
        </Link>
      </CardContent>
    </Card>
  )
}
