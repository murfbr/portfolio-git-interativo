import { useState, useMemo } from 'react'
import { Search, FolderGit2, ListFilter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ProjectCard } from '@/components/ProjectCard'
import { projectsData, type MaintenanceStatus } from '@/data/portfolio-data'
import { Button } from '@/components/ui/button'

const statusOptions: MaintenanceStatus[] = ['Active', 'Stable', 'Updating', 'Archived']

const Projects = () => {
  const [search, setSearch] = useState('')
  const [selectedLang, setSelectedLang] = useState<string | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<MaintenanceStatus | null>(null)

  const languages = useMemo(() => {
    const langs = new Set(projectsData.map((p) => p.language))
    return Array.from(langs).sort()
  }, [])

  const filteredProjects = useMemo(() => {
    return projectsData.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      const matchesLang = selectedLang ? p.language === selectedLang : true
      const matchesStatus = selectedStatus ? p.maintenanceStatus === selectedStatus : true
      return matchesSearch && matchesLang && matchesStatus
    })
  }, [search, selectedLang, selectedStatus])

  return (
    <div className="container py-12 md:py-20 animate-fade-in">
      <div className="max-w-2xl mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
          Projects
        </h1>
        <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
          A showcase of my recent work in architecture, performance optimization, and distributed
          systems. Use the filters to find specific technologies or statuses.
        </p>
      </div>

      <div className="flex flex-col gap-6 mb-10 p-6 border border-border/40 bg-card/40 rounded-3xl backdrop-blur-sm">
        <div className="relative w-full md:max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search projects by name or description..."
            className="pl-11 h-12 bg-background/60 border-border/50 focus-visible:ring-primary/20 rounded-xl text-base"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
              <ListFilter className="h-4 w-4 text-muted-foreground" /> Language
            </h3>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedLang === null ? 'default' : 'secondary'}
                className={`cursor-pointer text-sm rounded-lg px-3 py-1 transition-all ${selectedLang === null ? 'bg-primary text-primary-foreground' : 'bg-secondary/60 hover:bg-secondary text-secondary-foreground font-normal'}`}
                onClick={() => setSelectedLang(null)}
              >
                All
              </Badge>
              {languages.map((lang) => (
                <Badge
                  key={lang}
                  variant={selectedLang === lang ? 'default' : 'secondary'}
                  className={`cursor-pointer text-sm rounded-lg px-3 py-1 transition-all ${selectedLang === lang ? 'bg-primary text-primary-foreground' : 'bg-secondary/60 hover:bg-secondary text-secondary-foreground font-normal'}`}
                  onClick={() => setSelectedLang(lang)}
                >
                  {lang}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
              <ListFilter className="h-4 w-4 text-muted-foreground" /> Status
            </h3>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedStatus === null ? 'default' : 'secondary'}
                className={`cursor-pointer text-sm rounded-lg px-3 py-1 transition-all ${selectedStatus === null ? 'bg-primary text-primary-foreground' : 'bg-secondary/60 hover:bg-secondary text-secondary-foreground font-normal'}`}
                onClick={() => setSelectedStatus(null)}
              >
                All
              </Badge>
              {statusOptions.map((status) => (
                <Badge
                  key={status}
                  variant={selectedStatus === status ? 'default' : 'secondary'}
                  className={`cursor-pointer text-sm rounded-lg px-3 py-1 transition-all ${selectedStatus === status ? 'bg-primary text-primary-foreground' : 'bg-secondary/60 hover:bg-secondary text-secondary-foreground font-normal'}`}
                  onClick={() => setSelectedStatus(status)}
                >
                  {status}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6 text-sm text-muted-foreground flex justify-between items-center">
        <span>
          Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
        </span>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in border border-dashed border-border/50 bg-card/20 rounded-3xl">
          <div className="mb-4 p-4 bg-secondary/50 rounded-full">
            <FolderGit2 className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-foreground">No projects found</h3>
          <p className="text-muted-foreground text-sm max-w-md">
            We couldn't find any projects matching your current filters. Try adjusting your search
            criteria.
          </p>
          <Button
            variant="outline"
            className="mt-6 rounded-full"
            onClick={() => {
              setSearch('')
              setSelectedLang(null)
              setSelectedStatus(null)
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}

export default Projects
