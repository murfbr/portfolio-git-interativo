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
      <div className="max-w-3xl mx-auto mb-16 text-left">
        <h1 className="terminal-prompt text-3xl md:text-4xl font-display font-bold mb-6 text-foreground">
          cat about_me.md
        </h1>
        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-8 border border-border/50 bg-card/10 p-4 rounded-sm">
          <div className="w-24 h-24 shrink-0 rounded-sm overflow-hidden border-2 border-primary/50 grayscale hover:grayscale-0 transition-all duration-500">
            <img
              src={portfolioData.profile.avatarUrl}
              alt={portfolioData.profile.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-primary">{portfolioData.profile.name}</h2>
            <p className="text-sm font-mono text-muted-foreground">
              ID: {portfolioData.profile.username}
            </p>
            <p className="text-sm text-muted-foreground">{portfolioData.profile.role}</p>
          </div>
        </div>
        <div className="bg-card/20 border border-border/50 p-6 rounded-sm">
          <p className="text-sm md:text-base font-mono text-muted-foreground whitespace-pre-line leading-relaxed">
            {portfolioData.profile.fullBio}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-16 lg:gap-24 mb-20">
        <div className="space-y-12">
          {/* Experience Timeline */}
          <section>
            <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2 text-foreground">
              <span className="text-primary mr-2">#</span> Execution_Log (Experience)
            </h2>
            <div className="space-y-8 pl-4 border-l border-primary/30 relative">
              {portfolioData.experience.map((exp, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[21px] top-1 w-3 h-3 bg-background border-2 border-primary rounded-sm shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
                  <div className="mb-1 text-xs font-mono font-semibold text-primary/80">
                    {exp.period}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                  <div className="text-sm text-muted-foreground font-medium mb-2">
                    {exp.company}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Education Timeline */}
          <section>
            <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2 text-foreground">
              <span className="text-primary mr-2">#</span> Training_Modules (Education)
            </h2>
            <div className="space-y-8 pl-4 border-l border-primary/30 relative">
              {portfolioData.education.map((edu, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[21px] top-1 w-3 h-3 bg-background border-2 border-primary rounded-sm shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
                  <div className="mb-1 text-xs font-mono font-semibold text-primary/80">
                    {edu.period}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{edu.degree}</h3>
                  <div className="text-sm text-muted-foreground font-medium">{edu.institution}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2 text-foreground">
            <span className="text-primary mr-2">#</span> Open_Socket (Contact)
          </h2>
          <div className="glass-card p-6 sm:p-8 rounded-sm border-border/50">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                        Name_Var
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter string..."
                          className="bg-background/50 border-primary/20 focus-visible:ring-primary/50 rounded-sm font-mono text-sm"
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
                      <FormLabel className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                        Email_Var
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="user@host.com"
                          className="bg-background/50 border-primary/20 focus-visible:ring-primary/50 rounded-sm font-mono text-sm"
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
                      <FormLabel className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                        Payload
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Input transmission..."
                          className="min-h-[150px] bg-background/50 resize-y border-primary/20 focus-visible:ring-primary/50 rounded-sm font-mono text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent hover:border-primary/50 rounded-sm"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    'Transmitting...'
                  ) : (
                    <>
                      POST /api/contact
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </Form>

            <div className="mt-8 pt-8 border-t border-border/50 space-y-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground font-mono">
                <Mail className="h-4 w-4 text-primary" />
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4"
                >
                  {portfolioData.profile.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground font-mono">
                <MapPin className="h-4 w-4 text-primary" />
                <span>LOC: 127.0.0.1 (Remote)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
