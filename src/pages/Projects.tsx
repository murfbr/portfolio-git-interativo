import { useState, useMemo } from 'react'
import { Search, FolderGit2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ProjectCard } from '@/components/ProjectCard'
import { projectsData } from '@/data/portfolio-data'

const Projects = () => {
  const [search, setSearch] = useState('')
  const [selectedLang, setSelectedLang] = useState<string | null>(null)

  // Get unique languages for filter
  const languages = useMemo(() => {
    const langs = new Set(projectsData.map((p) => p.language))
    return Array.from(langs).sort()
  }, [])

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projectsData.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      const matchesLang = selectedLang ? p.language === selectedLang : true
      return matchesSearch && matchesLang
    })
  }, [search, selectedLang])

  return (
    <div className="container py-12 md:py-20 animate-fade-in">
      <div className="max-w-2xl mb-12">
        <h1 className="text-4xl font-display font-bold mb-4">Meus Projetos</h1>
        <p className="text-lg text-muted-foreground">
          Explore os repositórios do meu GitHub. Aqui você encontra desde pequenos experimentos até
          projetos em produção.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-10 items-start md:items-center justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome ou descrição..."
            className="pl-10 h-11 bg-background"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge
            variant={selectedLang === null ? 'default' : 'secondary'}
            className="cursor-pointer text-sm py-1.5 px-3"
            onClick={() => setSelectedLang(null)}
          >
            Todos
          </Badge>
          {languages.map((lang) => (
            <Badge
              key={lang}
              variant={selectedLang === lang ? 'default' : 'secondary'}
              className="cursor-pointer text-sm py-1.5 px-3 transition-colors hover:bg-primary/80"
              onClick={() => setSelectedLang(lang)}
            >
              {lang}
            </Badge>
          ))}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
          <div className="h-20 w-20 bg-muted rounded-full flex items-center justify-center mb-6">
            <FolderGit2 className="h-10 w-10 text-muted-foreground opacity-50" />
          </div>
          <h3 className="text-2xl font-semibold mb-2">Nenhum projeto encontrado</h3>
          <p className="text-muted-foreground max-w-md">
            Não encontramos nenhum repositório que corresponda a "{search}". Tente mudar os filtros
            ou o termo de busca.
          </p>
        </div>
      )}
    </div>
  )
}

export default Projects
