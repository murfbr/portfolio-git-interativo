import { useState } from 'react'
import { useForm } from 'react-form-hook'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Briefcase, GraduationCap, Mail, MapPin, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { toast } from 'sonner'
import { portfolioData } from '@/data/portfolio-data'
import { useForm as useHookForm } from 'react-hook-form'

const formSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres.'),
  email: z.string().email('E-mail inválido.'),
  message: z.string().min(10, 'A mensagem deve ter pelo menos 10 caracteres.'),
})

const About = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useHookForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      console.log(values)
      setIsSubmitting(false)
      toast.success('Mensagem enviada com sucesso!', {
        description: 'Retornarei o contato o mais breve possível.',
      })
      form.reset()
    }, 1500)
  }

  return (
    <div className="container py-12 md:py-20 animate-fade-in">
      <div className="max-w-3xl mx-auto mb-16 text-center">
        <h1 className="text-4xl font-display font-bold mb-6">Sobre Mim</h1>
        <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-muted shadow-lg">
          <img
            src={portfolioData.profile.avatarUrl}
            alt={portfolioData.profile.name}
            className="w-full h-full object-cover"
          />
        </div>
        <p className="text-lg text-muted-foreground whitespace-pre-line text-left md:text-center">
          {portfolioData.profile.fullBio}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16 lg:gap-24 mb-20">
        <div className="space-y-12">
          {/* Experience Timeline */}
          <section>
            <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
              <Briefcase className="h-6 w-6 text-primary" /> Experiência
            </h2>
            <div className="space-y-8 pl-4 border-l-2 border-muted relative">
              {portfolioData.experience.map((exp, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-background"></span>
                  <div className="mb-1 text-sm font-semibold text-primary">{exp.period}</div>
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <div className="text-muted-foreground font-medium mb-2">{exp.company}</div>
                  <p className="text-sm text-muted-foreground">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Education Timeline */}
          <section>
            <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" /> Educação
            </h2>
            <div className="space-y-8 pl-4 border-l-2 border-muted relative">
              {portfolioData.education.map((edu, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-background"></span>
                  <div className="mb-1 text-sm font-semibold text-primary">{edu.period}</div>
                  <h3 className="text-xl font-bold">{edu.degree}</h3>
                  <div className="text-muted-foreground font-medium">{edu.institution}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
            <Mail className="h-6 w-6 text-primary" /> Fale Comigo
          </h2>
          <div className="glass-card p-6 sm:p-8 rounded-xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Seu nome completo"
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
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-mail</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="voce@exemplo.com"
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
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mensagem</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Como posso te ajudar?"
                          className="min-h-[150px] bg-background/50 resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-11" disabled={isSubmitting}>
                  {isSubmitting ? (
                    'Enviando...'
                  ) : (
                    <>
                      Enviar Mensagem
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </Form>

            <div className="mt-8 pt-8 border-t border-border/50 space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-5 w-5" />
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {portfolioData.profile.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5" />
                <span>Remoto / São Paulo, BR</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
