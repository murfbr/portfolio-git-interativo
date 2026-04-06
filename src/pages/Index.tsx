import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Download, GitBranch, Star, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProjectCard } from '@/components/ProjectCard'
import { ExpertiseDashboard } from '@/components/ExpertiseDashboard'
import { portfolioData, projectsData } from '@/data/portfolio-data'

const Index = () => {
  const featuredProjects = projectsData.filter((p) =>
    portfolioData.featuredProjectIds.includes(p.id),
  )

  return (
    <div className="flex flex-col gap-24 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="container pt-24 md:pt-32 flex flex-col items-start gap-8 animate-slide-up relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="inline-flex items-center rounded-full border border-border/50 px-3 py-1 text-sm bg-background/50 backdrop-blur-sm text-muted-foreground shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
          Available for new opportunities
        </div>

        <div className="space-y-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1]">
            <span className="text-foreground block">{portfolioData.profile.name}</span>
            <span className="text-gradient block">
              {portfolioData.profile.role.split('&')[0].trim()}
            </span>
            <span className="text-muted-foreground text-3xl md:text-5xl lg:text-6xl block mt-2 font-medium tracking-tight">
              & {portfolioData.profile.role.split('&')[1].trim()}
            </span>
          </h1>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          {portfolioData.profile.shortBio}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
          <Button
            asChild
            size="lg"
            className="h-12 px-8 group bg-primary text-primary-foreground hover:bg-primary/90 rounded-full shadow-md"
          >
            <Link to="/projects">
              View Projects
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 px-8 rounded-full border-border hover:bg-secondary"
          >
            <a href="#cv-link" download>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>
      </section>

      {/* GitHub Stats Section */}
      <section className="container animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Repositories', value: portfolioData.stats.totalRepos, icon: BookOpen },
            { label: 'Total Stars', value: portfolioData.stats.totalStars, icon: Star },
            { label: 'Contributions', value: portfolioData.stats.contributions, icon: GitBranch },
            { label: 'Followers', value: portfolioData.stats.followers, icon: Users },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-6 flex flex-col items-start gap-3 rounded-2xl"
            >
              <div className="p-2 bg-primary/10 rounded-lg">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-3xl font-semibold text-foreground tracking-tight">
                  {stat.value}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expertise & Tech Stack */}
      <section className="container animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight mb-3">Expertise & Architecture</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Leveraging modern cloud infrastructure to build secure, scalable, and highly available
            applications.
          </p>
        </div>
        <ExpertiseDashboard />
      </section>

      {/* Featured Projects */}
      <section className="container animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-3">Selected Work</h2>
            <p className="text-muted-foreground text-lg">
              Highlighting recent projects and technical deep-dives.
            </p>
          </div>
          <Button
            asChild
            variant="ghost"
            className="hidden sm:flex group text-muted-foreground hover:text-foreground rounded-full px-6"
          >
            <Link to="/projects">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Button asChild variant="outline" className="w-full rounded-full">
            <Link to="/projects">View All Projects</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default Index
