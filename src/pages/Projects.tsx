import { useState, useMemo } from 'react'
import { Search, FolderGit2, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ProjectCard } from '@/components/ProjectCard'
import { projectsData, type MaintenanceStatus } from '@/data/portfolio-data'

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
        <h1 className="terminal-prompt text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
          ls -la ./repositories
        </h1>
        <p className="text-sm font-mono text-muted-foreground border-l-2 border-primary/50 pl-4 mt-6">
          Exploring source code registry. Fetching project metadata from remote datastore. Use
          filters to query specific technology stacks or maintenance states.
        </p>
      </div>

      <div className="flex flex-col gap-6 mb-10 p-6 border border-border/50 bg-card/20 rounded-md">
        <div className="relative w-full md:max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
          <Input
            placeholder="grep -i 'search_term'..."
            className="pl-10 h-11 bg-background/50 border-primary/30 focus-visible:ring-primary/50 rounded-sm font-mono text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground flex items-center gap-2">
              <Filter className="h-3 w-3" /> LANGUAGE_FILTER
            </h3>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedLang === null ? 'default' : 'outline'}
                className={`cursor-pointer text-xs rounded-sm transition-colors ${selectedLang === null ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border-border hover:border-primary/50 hover:text-primary'}`}
                onClick={() => setSelectedLang(null)}
              >
                ALL
              </Badge>
              {languages.map((lang) => (
                <Badge
                  key={lang}
                  variant={selectedLang === lang ? 'default' : 'outline'}
                  className={`cursor-pointer text-xs rounded-sm transition-colors ${selectedLang === lang ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border-border hover:border-primary/50 hover:text-primary'}`}
                  onClick={() => setSelectedLang(lang)}
                >
                  {lang.toUpperCase()}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground flex items-center gap-2">
              <Filter className="h-3 w-3" /> STATUS_FILTER
            </h3>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedStatus === null ? 'default' : 'outline'}
                className={`cursor-pointer text-xs rounded-sm transition-colors ${selectedStatus === null ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border-border hover:border-primary/50 hover:text-primary'}`}
                onClick={() => setSelectedStatus(null)}
              >
                ALL
              </Badge>
              {statusOptions.map((status) => (
                <Badge
                  key={status}
                  variant={selectedStatus === status ? 'default' : 'outline'}
                  className={`cursor-pointer text-xs rounded-sm transition-colors ${selectedStatus === status ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border-border hover:border-primary/50 hover:text-primary'}`}
                  onClick={() => setSelectedStatus(status)}
                >
                  {status.toUpperCase()}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6 text-sm text-muted-foreground border-b border-border/50 pb-2 flex justify-between">
        <span>total {filteredProjects.length} records found</span>
        <span>drwxr-xr-x</span>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in border border-dashed border-border/50 bg-card/10">
          <div className="mb-4">
            <FolderGit2 className="h-12 w-12 text-muted-foreground opacity-50" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-foreground">ERR_NOT_FOUND</h3>
          <p className="text-muted-foreground text-sm max-w-md">
            Query returned 0 results. Check your filters or search parameters.
          </p>
          <Button
            variant="outline"
            className="mt-6 border-primary/30 hover:border-primary hover:text-primary"
            onClick={() => {
              setSearch('')
              setSelectedLang(null)
              setSelectedStatus(null)
            }}
          >
            Reset Query
          </Button>
        </div>
      )}
    </div>
  )
}

export default Projects
