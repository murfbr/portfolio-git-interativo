import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { projectsData } from '@/data/portfolio-data'

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>()
  const project = projectsData.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-in">
        <h2 className="text-2xl font-light mb-4 text-foreground">Project not found</h2>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/projects">Return to Gallery</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto py-12 md:py-24 animate-fade-in w-full">
      <Button
        asChild
        variant="ghost"
        className="mb-12 -ml-4 text-muted-foreground hover:text-foreground transition-colors"
      >
        <Link to="/projects">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Gallery
        </Link>
      </Button>

      <div className="space-y-16">
        <header className="space-y-6">
          <div className="flex items-center gap-4 text-sm font-medium tracking-widest uppercase text-muted-foreground">
            <span>{project.year}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-foreground leading-[1.1]">
            {project.name}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light max-w-3xl">
            {project.description}
          </p>
        </header>

        <div className="h-px w-full bg-border/40" />

        <section className="grid md:grid-cols-3 gap-12 lg:gap-16">
          <div className="md:col-span-2 space-y-12">
            <div>
              <h2 className="text-sm font-medium tracking-widest uppercase text-foreground/50 mb-4">
                The Challenge & Outcome
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed font-light whitespace-pre-line">
                {project.impact}
              </p>
            </div>
            {project.readme && (
              <div>
                <h2 className="text-sm font-medium tracking-widest uppercase text-foreground/50 mb-4">
                  Architecture Notes
                </h2>
                <div className="prose prose-neutral dark:prose-invert prose-p:font-light prose-p:leading-relaxed prose-headings:font-light max-w-none">
                  {project.readme}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-10">
            {project.link && (
              <Button
                asChild
                className="w-full h-12 rounded-full font-medium bg-foreground text-background hover:bg-foreground/90 transition-all"
                size="lg"
              >
                <a href={project.link} target="_blank" rel="noreferrer">
                  View Live Project
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            )}

            {project.topics && project.topics.length > 0 && (
              <div>
                <h3 className="text-xs font-medium tracking-widest uppercase text-foreground/50 mb-4">
                  Infrastructure
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-4 py-1.5 rounded-full border border-border/40 text-xs text-muted-foreground capitalize font-medium"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default ProjectDetail
