import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { AdminProject } from '@/types/admin'

const projectSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  imageUrl: z.string().url('Must be a valid URL').or(z.literal('')),
  link: z.string().url('Must be a valid URL').or(z.literal('')),
  isVisible: z.boolean().default(true),
})

type ProjectFormValues = z.infer<typeof projectSchema>

interface AdminProjectModalProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  project: AdminProject | null
  onSave: (project: AdminProject) => void
}

export function AdminProjectModal({
  isOpen,
  onOpenChange,
  project,
  onSave,
}: AdminProjectModalProps) {
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: '',
      description: '',
      imageUrl: '',
      link: '',
      isVisible: true,
    },
  })

  useEffect(() => {
    if (isOpen) {
      if (project) {
        form.reset(project)
      } else {
        form.reset({ name: '', description: '', imageUrl: '', link: '', isVisible: true })
      }
    }
  }, [isOpen, project, form])

  const onSubmit = (data: ProjectFormValues) => {
    onSave({
      id: project?.id || '',
      name: data.name,
      description: data.description,
      imageUrl: data.imageUrl || '',
      link: data.link || '',
      isVisible: data.isVisible,
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="border-border/50 bg-background/95 backdrop-blur-xl sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-light tracking-tight">
            {project ? 'Edit Project' : 'New Project'}
          </DialogTitle>
          <DialogDescription className="font-light">
            {project
              ? 'Refine your project details.'
              : 'Add a new piece of work to your portfolio.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Project Name" className="bg-background/50" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="A brief overview of the project and its impact."
                      className="resize-none bg-background/50"
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image URL</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://example.com/image.jpg"
                        className="bg-background/50"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="link"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Link</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." className="bg-background/50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="isVisible"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-xl border border-border/50 bg-background/30 p-4 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base font-medium">Public Visibility</FormLabel>
                    <FormDescription className="text-xs">
                      Feature this project prominently on your main portfolio.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="data-[state=checked]:bg-foreground data-[state=unchecked]:bg-muted"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <DialogFooter className="pt-2">
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" className="rounded-full px-6">
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
