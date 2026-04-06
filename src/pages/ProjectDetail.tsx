import { useParams, Link, Navigate } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  FileCode2,
  Github,
  Scale,
  Star,
  ExternalLink,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { projectsData } from '@/data/portfolio-data'

const ProjectDetail = () => {
  const { id } = useParams()
  const project = projectsData.find((p) => p.id === id)

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const formattedDate = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(project.updatedAt))

  return (
    <div className="container py-10 md:py-16 animate-fade-in">
      <Button
        asChild
        variant="ghost"
        className="mb-8 -ml-4 text-muted-foreground hover:text-foreground"
      >
        <Link to="/projects">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para projetos
        </Link>
      </Button>

      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <h1 className="text-3xl md:text-5xl font-display font-bold">{project.name}</h1>
              <Badge className="text-sm bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                {project.language}
              </Badge>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">{project.description}</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="gap-2">
              <a href={project.html_url} target="_blank" rel="noreferrer">
                <Github className="h-5 w-5" />
                Ver no GitHub
              </a>
            </Button>
            {project.homepage && (
              <Button asChild variant="outline" size="lg" className="gap-2">
                <a href={project.homepage} target="_blank" rel="noreferrer">
                  <ExternalLink className="h-5 w-5" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>

          <Card className="glass-card overflow-hidden">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <FileCode2 className="h-5 w-5 text-muted-foreground" />
                README.md
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 md:p-8 prose prose-slate dark:prose-invert max-w-none prose-headings:font-display prose-a:text-primary">
              <div
                dangerouslySetInnerHTML={{
                  __html: project.readme
                    .replace(/\n/g, '<br/>')
                    .replace(/# (.*?)<br\/>/g, '<h1>$1</h1>')
                    .replace(/## (.*?)<br\/>/g, '<h2>$1</h2>'),
                }}
              />
            </CardContent>
          </Card>
        </div>

        <div className="w-full lg:w-80 flex flex-col gap-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">Metadados</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Star className="h-4 w-4" /> Estrelas
                </span>
                <span className="font-medium">{project.stars}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" /> Atualizado
                </span>
                <span className="font-medium">{formattedDate}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Scale className="h-4 w-4" /> Licença
                </span>
                <span className="font-medium">MIT</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">Tópicos</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {project.topics.map((topic) => (
                <Badge key={topic} variant="secondary">
                  {topic}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5" /> Contribuidores
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {[1, 2, 3].map((seed) => (
                <img
                  key={seed}
                  src={`https://img.usecurling.com/ppl/thumbnail?seed=${seed}`}
                  alt={`Contributor ${seed}`}
                  className="w-10 h-10 rounded-full border-2 border-background shadow-sm hover:scale-110 transition-transform cursor-pointer"
                  title="GitHub User"
                />
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
