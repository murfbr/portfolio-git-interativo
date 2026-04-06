import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Code2, Download, GitBranch, Star, Users } from 'lucide-react'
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
      <section className="container pt-20 pb-12 md:pt-32 md:pb-24 flex flex-col items-center text-center gap-8 animate-slide-up relative">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>

        <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-muted/50 backdrop-blur-sm">
          <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
          Disponível para novas oportunidades
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl tracking-tight">
          <span className="text-gradient block mb-2">
            {portfolioData.profile.role.split('&')[0]}
          </span>
          <span className="text-foreground">& {portfolioData.profile.role.split('&')[1]}</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
          {portfolioData.profile.shortBio}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
          <Button asChild size="lg" className="h-12 px-8 group">
            <Link to="/projects">
              Ver Projetos
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-12 px-8">
            <a href="#cv-link" download>
              <Download className="mr-2 h-4 w-4" />
              Baixar CV
            </a>
          </Button>
        </div>
      </section>

      {/* GitHub Stats Section */}
      <section className="container animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Repositórios', value: portfolioData.stats.totalRepos, icon: BookOpen },
            { label: 'Estrelas', value: portfolioData.stats.totalStars, icon: Star },
            { label: 'Commits (Ano)', value: portfolioData.stats.contributions, icon: GitBranch },
            { label: 'Seguidores', value: portfolioData.stats.followers, icon: Users },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card p-6 flex flex-col items-center justify-center text-center gap-2 rounded-xl"
            >
              <stat.icon className="h-6 w-6 text-primary mb-2 opacity-80" />
              <h3 className="text-3xl font-display font-bold">{stat.value}</h3>
              <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee Section */}
      <section className="w-full bg-muted/30 py-10 border-y border-border/50 overflow-hidden">
        <div className="container mb-6 text-center">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center justify-center gap-2">
            <Code2 className="h-4 w-4" /> Tecnologias e Ferramentas
          </h2>
        </div>
        <div className="relative flex w-full flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-marquee gap-8">
            {/* Double the list to make infinite scroll smooth */}
            {[...portfolioData.techStack, ...portfolioData.techStack].map((tech, i) => (
              <div key={`${tech}-${i}`} className="flex items-center justify-center min-w-32">
                <span className="text-2xl font-display font-bold text-muted-foreground/40 hover:text-primary transition-colors cursor-default">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="container animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2">Projetos em Destaque</h2>
            <p className="text-muted-foreground">Uma seleção dos meus melhores trabalhos.</p>
          </div>
          <Button asChild variant="ghost" className="hidden sm:flex group">
            <Link to="/projects">
              Ver todos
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
          <Button asChild variant="outline" className="w-full">
            <Link to="/projects">Ver todos os projetos</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default Index
