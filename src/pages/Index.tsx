import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Code2,
  Download,
  GitBranch,
  Star,
  Users,
  Terminal,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProjectCard } from '@/components/ProjectCard'
import { portfolioData, projectsData } from '@/data/portfolio-data'

const Index = () => {
  const featuredProjects = projectsData.filter((p) =>
    portfolioData.featuredProjectIds.includes(p.id),
  )

  return (
    <div className="flex flex-col gap-20 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="container pt-20 pb-12 md:pt-32 md:pb-24 flex flex-col items-start gap-8 animate-slide-up relative">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-50"></div>

        <div className="inline-flex items-center border border-primary/30 px-3 py-1 text-sm bg-primary/5 backdrop-blur-sm text-primary">
          <span className="flex h-2 w-2 bg-primary mr-2 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
          SYS.STATUS: ONLINE
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl tracking-tight leading-tight">
            <span className="terminal-prompt block text-muted-foreground mb-2 text-2xl md:text-4xl font-normal">
              whoami
            </span>
            <span className="text-gradient block">{portfolioData.profile.role.split('&')[0]}</span>
            <span className="text-foreground">& {portfolioData.profile.role.split('&')[1]}</span>
          </h1>
        </div>

        <div className="bg-card/30 border border-border/50 p-6 max-w-2xl font-mono text-sm md:text-base text-muted-foreground whitespace-pre-line leading-relaxed border-l-2 border-l-primary">
          {portfolioData.profile.shortBio}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
          <Button
            asChild
            size="lg"
            className="h-12 px-8 group bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent hover:border-primary/50 hover:shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all"
          >
            <Link to="/projects">
              <Terminal className="mr-2 h-4 w-4" />
              Execute ./projects
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 px-8 border-primary/30 hover:border-primary hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <a href="#cv-link" download>
              <Download className="mr-2 h-4 w-4" />
              cat resume.pdf
            </a>
          </Button>
        </div>
      </section>

      {/* GitHub Stats Section */}
      <section className="container animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <h2 className="terminal-prompt text-xl mb-6">github_metrics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'REPOSITORIES', value: portfolioData.stats.totalRepos, icon: BookOpen },
            { label: 'STARS_GAINED', value: portfolioData.stats.totalStars, icon: Star },
            { label: 'COMMITS_YTD', value: portfolioData.stats.contributions, icon: GitBranch },
            { label: 'FOLLOWERS', value: portfolioData.stats.followers, icon: Users },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card p-6 flex flex-col items-start gap-2 border-l-2 border-l-primary/50 hover:border-l-primary"
            >
              <stat.icon className="h-5 w-5 text-primary mb-2 opacity-80" />
              <h3 className="text-3xl font-display font-bold text-foreground">{stat.value}</h3>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee Section */}
      <section className="w-full bg-card/20 py-10 border-y border-border/50 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none"></div>
        <div className="container mb-6">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider flex items-center gap-2">
            <Code2 className="h-4 w-4" /> TECH_STACK_MODULES LOADED
          </h2>
        </div>
        <div className="relative flex w-full flex-nowrap overflow-hidden">
          <div className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-marquee gap-12">
            {[...portfolioData.techStack, ...portfolioData.techStack].map((tech, i) => (
              <div key={`${tech}-${i}`} className="flex items-center justify-center min-w-max">
                <span className="text-xl font-display text-muted-foreground/60 hover:text-primary transition-colors cursor-default drop-shadow-sm">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="container animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="terminal-prompt text-2xl font-display font-bold mb-2">
              ls ./featured_projects
            </h2>
            <p className="text-muted-foreground text-sm">
              Critical systems currently running in production.
            </p>
          </div>
          <Button
            asChild
            variant="ghost"
            className="hidden sm:flex group text-muted-foreground hover:text-primary hover:bg-primary/10"
          >
            <Link to="/projects">
              View All Logs
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button
            asChild
            variant="outline"
            className="w-full border-primary/30 hover:border-primary hover:text-primary hover:bg-primary/10"
          >
            <Link to="/projects">View All Projects</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default Index
