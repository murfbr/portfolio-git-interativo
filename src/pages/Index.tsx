import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProjectCard } from '@/components/ProjectCard'
import { ExpertiseDashboard } from '@/components/ExpertiseDashboard'
import { portfolioData, projectsData } from '@/data/portfolio-data'

const Index = () => {
  const featuredProjects = projectsData.filter((p) =>
    portfolioData.featuredProjectIds.includes(p.id),
  )

  return (
    <div className="flex flex-col gap-32 pb-20 w-full animate-fade-in">
      {/* Hero Section */}
      <section className="flex flex-col items-start gap-8 pt-12 md:pt-24 relative max-w-5xl">
        <div className="inline-flex items-center rounded-full border border-border/40 px-4 py-1.5 text-xs font-medium bg-secondary/30 text-muted-foreground backdrop-blur-md transition-colors hover:bg-secondary/50 hover:text-foreground cursor-pointer shadow-sm">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground opacity-30"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground"></span>
          </span>
          Available for highly impactful projects
        </div>

        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter leading-[1.05]">
            <span className="text-foreground block">{portfolioData.profile.name}.</span>
            <span className="text-muted-foreground block mt-1">
              {(portfolioData.profile as any).roleHighlight || 'Vibecoding Specialist'}
            </span>
          </h1>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed font-light">
          {portfolioData.profile.shortBio}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
          <Button
            asChild
            size="lg"
            className="h-12 px-8 group bg-foreground text-background hover:bg-foreground/90 rounded-full text-base shadow-sm"
          >
            <Link to="/projects">
              Explore Projects
              <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="h-12 px-8 rounded-full text-muted-foreground hover:text-foreground text-base hover:bg-secondary/50"
          >
            <a href={`mailto:${portfolioData.profile.email}`}>Contact Me</a>
          </Button>
        </div>
      </section>

      {/* Expertise & Architecture */}
      <section className="w-full relative">
        <div className="mb-12 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-foreground">
            Architecting for Scale
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed font-light">
            Leveraging a carefully curated stack to build resilient, serverless applications that
            perform effortlessly under load.
          </p>
        </div>
        <ExpertiseDashboard />
      </section>

      {/* Featured Projects */}
      <section className="w-full">
        <div className="flex items-end justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-foreground">
              Selected Work
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed font-light">
              Showcasing recent high-impact solutions utilizing modern infrastructure.
            </p>
          </div>
          <Button
            asChild
            variant="ghost"
            className="hidden sm:flex group text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-full px-6 h-10"
          >
            <Link to="/projects">
              View All
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12 text-center sm:hidden">
          <Button asChild variant="outline" className="w-full rounded-full h-12">
            <Link to="/projects">View All Projects</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default Index
