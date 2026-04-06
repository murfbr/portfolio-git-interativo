import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { type Project } from '@/data/portfolio-data'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  className?: string
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className={cn(
        'group block p-8 rounded-3xl glass-card relative overflow-hidden transition-all duration-700 hover:-translate-y-1',
        className,
      )}
    >
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-2xl font-medium tracking-tight text-foreground group-hover:text-foreground/80 transition-colors pr-8">
          {project.name}
        </h3>
        <div className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground group-hover:bg-foreground group-hover:text-background transition-all duration-500 shrink-0">
          <ArrowRight className="h-4 w-4 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-base leading-relaxed text-muted-foreground font-light">
            {project.description}
          </p>
        </div>

        <div className="pt-6 border-t border-border/40">
          <span className="text-xs font-medium tracking-widest uppercase text-foreground/50 mb-2 block">
            Impact
          </span>
          <p className="text-sm leading-relaxed text-foreground/80 font-light">{project.impact}</p>
        </div>
      </div>

      <div className="absolute top-8 right-8 text-xs font-medium text-muted-foreground/50 pointer-events-none">
        {project.year}
      </div>
    </Link>
  )
}
