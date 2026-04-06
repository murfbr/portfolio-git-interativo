import { ProjectCard } from '@/components/ProjectCard'
import { projectsData } from '@/data/portfolio-data'

const Projects = () => {
  return (
    <div className="w-full flex flex-col gap-16 pb-20 animate-fade-in">
      <div className="max-w-3xl pt-16 md:pt-24">
        <h1 className="text-5xl md:text-7xl font-light tracking-tighter mb-8 text-foreground">
          Gallery.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
          A curated collection of solutions where minimal design meets high-performance
          architecture. Each project represents a careful balance of aesthetic refinement and robust
          infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 animate-slide-up">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

export default Projects
