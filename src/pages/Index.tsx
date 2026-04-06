import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProjectCard } from '@/components/ProjectCard'
import { portfolioData, projectsData } from '@/data/portfolio-data'

const Index = () => {
  const featuredProjects = projectsData.filter((p) =>
    portfolioData.featuredProjectIds.includes(p.id),
  )

  return (
    <div className="flex flex-col gap-32 pb-20 w-full animate-fade-in">
      {/* Hero Section */}
      <section className="flex flex-col items-start gap-8 pt-20 md:pt-32 max-w-4xl">
        <div className="inline-flex items-center rounded-full border border-border/40 px-4 py-1.5 text-xs font-medium bg-secondary/30 text-muted-foreground backdrop-blur-md transition-colors hover:bg-secondary/50 hover:text-foreground shadow-sm">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground opacity-20"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground/60"></span>
          </span>
          Available for new opportunities
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-light tracking-tighter leading-[1.1]">
            <span className="text-foreground block font-medium">{portfolioData.profile.name}.</span>
            <span className="text-muted-foreground block text-gradient mt-2">
              {portfolioData.profile.roleHighlight}
            </span>
          </h1>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed font-light mt-4">
          {portfolioData.profile.shortBio}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 mt-8 w-full sm:w-auto">
          <Button
            asChild
            size="lg"
            className="h-14 px-8 group bg-foreground text-background hover:bg-foreground/90 rounded-full text-base shadow-sm font-medium transition-all duration-300"
          >
            <Link to="/projects">View Selected Work</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="h-14 px-8 rounded-full text-muted-foreground hover:text-foreground text-base hover:bg-secondary/50 font-medium transition-all duration-300"
          >
            <Link to="/about">About Me</Link>
          </Button>
        </div>
      </section>

      {/* Philosophy / Invisible Tech */}
      <section className="w-full max-w-3xl">
        <h2 className="text-sm font-medium tracking-widest uppercase text-foreground/50 mb-6">
          Philosophy
        </h2>
        <h3 className="text-3xl md:text-4xl font-light tracking-tight mb-6 text-foreground leading-tight">
          Invisible infrastructure for visible impact.
        </h3>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed font-light">
          Great design extends beyond the visual interface—it permeates the architecture. By
          harnessing the robust scalability of Google Cloud and the fluid real-time data
          synchronization of Firestore, I build systems that perform effortlessly. The technology
          remains invisible, allowing the user experience to take center stage.
        </p>
      </section>

      {/* Featured Projects */}
      <section className="w-full">
        <div className="flex items-end justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4 text-foreground">
              Selected Work
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed font-light">
              A curation of recent solutions focusing on elegant architecture.
            </p>
          </div>
          <Button
            asChild
            variant="ghost"
            className="hidden sm:flex group text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-full px-6 h-10 font-medium"
          >
            <Link to="/projects">
              Explore Gallery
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
          <Button asChild variant="outline" className="w-full rounded-full h-14 font-medium">
            <Link to="/projects">Explore Gallery</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default Index
