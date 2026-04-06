import { Edit2, ExternalLink, Image as ImageIcon, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { AdminProject } from '@/types/admin'

interface AdminProjectListProps {
  projects: AdminProject[]
  onEdit: (project: AdminProject) => void
  onDelete: (id: string) => void
  onToggleVisibility: (id: string) => void
}

export function AdminProjectList({
  projects,
  onEdit,
  onDelete,
  onToggleVisibility,
}: AdminProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-16 text-center text-muted-foreground">
        <ImageIcon className="mb-4 h-16 w-16 opacity-20" />
        <p className="text-lg font-light">No projects found. Add your first piece of work.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-border/50 hover:bg-transparent">
            <TableHead className="w-[120px] font-medium">Preview</TableHead>
            <TableHead className="font-medium">Details</TableHead>
            <TableHead className="text-center font-medium">Visibility</TableHead>
            <TableHead className="text-right font-medium">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow
              key={project.id}
              className="group border-border/50 transition-colors hover:bg-muted/30"
            >
              <TableCell>
                <div className="h-16 w-24 overflow-hidden rounded-md border border-border/50 bg-muted/30">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <ImageIcon className="h-6 w-6 text-muted-foreground/30" />
                    </div>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div className="font-medium text-foreground tracking-tight">{project.name}</div>
                <div className="mt-1 line-clamp-1 max-w-md text-sm text-muted-foreground font-light">
                  {project.description}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center text-xs text-primary/70 transition-colors hover:text-primary"
                  >
                    <ExternalLink className="mr-1 h-3 w-3" /> Visit Project
                  </a>
                )}
              </TableCell>
              <TableCell className="text-center">
                <div className="flex justify-center">
                  <Switch
                    checked={project.isVisible}
                    onCheckedChange={() => onToggleVisibility(project.id)}
                    aria-label="Toggle visibility"
                    className="data-[state=checked]:bg-foreground data-[state=unchecked]:bg-muted"
                  />
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(project)}
                    className="h-8 w-8 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(project.id)}
                    className="h-8 w-8 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
