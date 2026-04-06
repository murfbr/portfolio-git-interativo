import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ProjectCard } from '@/components/ProjectCard'
import { projectsData } from '@/data/portfolio-data'

const Projects = () => {
  const [search, setSearch] = useState('')

  const filteredProjects = useMemo(() => {
    return projectsData.filter((p) => {
      return (
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      )
    })
  }, [search])

  return (
    <div className="w-full flex flex-col gap-12 pb-20 animate-fade-in">
      <div className="max-w-2xl pt-8">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6 text-foreground">
          Projects.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
          A curated selection of high-performance backend infrastructure and intuitive interfaces.
          Showcasing elegant solutions powered by Google Cloud and Firestore.
        </p>
      </div>

      <div className="relative max-w-md w-full">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search case studies..."
          className="pl-14 h-14 bg-secondary/30 border-border/40 focus-visible:ring-1 focus-visible:ring-foreground/20 rounded-2xl text-base backdrop-blur-sm shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 animate-slide-up">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-in border border-border/20 bg-secondary/10 rounded-3xl backdrop-blur-sm">
          <p className="text-muted-foreground text-lg font-light">
            No projects found matching your criteria.
          </p>
        </div>
      )}
    </div>
  )
}

export default Projects
