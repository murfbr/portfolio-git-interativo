import { useState } from 'react'
import { AlertCircle, Plus } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { projectsData } from '@/data/portfolio-data'
import { AdminProjectList } from '@/components/admin/AdminProjectList'
import { AdminProjectModal } from '@/components/admin/AdminProjectModal'
import { AdminProject } from '@/types/admin'

export default function Admin() {
  const [projects, setProjects] = useState<AdminProject[]>(() =>
    projectsData.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      imageUrl: `https://img.usecurling.com/p/600/400?q=abstract&color=black&seed=${p.id}`,
      link: p.link || p.html_url || '',
      isVisible: true,
    })),
  )
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<AdminProject | null>(null)

  const handleSave = (project: AdminProject) => {
    if (editingProject) {
      setProjects((prev) => prev.map((p) => (p.id === project.id ? project : p)))
    } else {
      setProjects((prev) => [{ ...project, id: Math.random().toString(36).slice(2, 9) }, ...prev])
    }
    setIsModalOpen(false)
    setEditingProject(null)
  }

  const handleDelete = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }

  const handleToggleVisibility = (id: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, isVisible: !p.isVisible } : p)))
  }

  const openEdit = (project: AdminProject) => {
    setEditingProject(project)
    setIsModalOpen(true)
  }

  const openNew = () => {
    setEditingProject(null)
    setIsModalOpen(true)
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-24 animate-in fade-in duration-700">
      <div className="mb-12 space-y-4">
        <h1 className="text-4xl font-light tracking-tight text-foreground md:text-5xl">Curate</h1>
        <p className="max-w-2xl text-lg font-light text-muted-foreground">
          Manage your portfolio visibility. Changes made here reflect instantly across your digital
          presence, maintaining your refined aesthetic.
        </p>
      </div>

      <Alert className="mb-10 border-border/50 bg-background/40 backdrop-blur-md shadow-sm">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle className="font-medium">Local State Mode</AlertTitle>
        <AlertDescription className="text-muted-foreground font-light">
          Data is currently managed via local React state. To persist changes permanently, connect a
          database like Skip Cloud or Supabase.
        </AlertDescription>
      </Alert>

      <div className="mb-6 flex justify-end">
        <Button onClick={openNew} className="rounded-full px-6 shadow-sm">
          <Plus className="mr-2 h-4 w-4" /> New Project
        </Button>
      </div>

      <div className="rounded-2xl border border-border/50 bg-background/40 p-2 shadow-sm backdrop-blur-xl">
        <AdminProjectList
          projects={projects}
          onEdit={openEdit}
          onDelete={handleDelete}
          onToggleVisibility={handleToggleVisibility}
        />
      </div>

      <AdminProjectModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        project={editingProject}
        onSave={handleSave}
      />
    </div>
  )
}
