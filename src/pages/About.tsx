import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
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
import { useForm } from 'react-hook-form'

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
})

const About = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      console.log(values)
      setIsSubmitting(false)
      toast.success('Message sent successfully.', {
        description: "I'll get back to you as soon as possible.",
      })
      form.reset()
    }, 1000)
  }

  return (
    <div className="w-full max-w-5xl mx-auto py-16 md:py-24 animate-fade-in">
      <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 lg:gap-24">
        {/* Left Column - Sticky Profile */}
        <div className="lg:sticky lg:top-32 h-fit space-y-8">
          <div className="w-32 h-32 rounded-full overflow-hidden mb-8 shadow-sm">
            <img
              src={portfolioData.profile.avatarUrl}
              alt={portfolioData.profile.name}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div>
            <h1 className="text-3xl font-medium tracking-tight text-foreground mb-2">
              {portfolioData.profile.name}
            </h1>
            <p className="text-lg text-muted-foreground font-light">{portfolioData.profile.role}</p>
          </div>
          <div className="prose prose-neutral dark:prose-invert">
            <p className="text-base text-muted-foreground leading-relaxed font-light whitespace-pre-line">
              {portfolioData.profile.fullBio}
            </p>
          </div>
        </div>

        {/* Right Column - Details & Contact */}
        <div className="space-y-24">
          {/* Experience */}
          <section>
            <h2 className="text-sm font-medium tracking-widest uppercase text-foreground/50 mb-8">
              Experience
            </h2>
            <div className="space-y-12">
              {portfolioData.experience.map((exp, i) => (
                <div key={i} className="group">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2 gap-2">
                    <h3 className="text-xl font-medium text-foreground">{exp.role}</h3>
                    <span className="text-sm text-muted-foreground font-light">{exp.period}</span>
                  </div>
                  <div className="text-base text-foreground/80 font-medium mb-4">{exp.company}</div>
                  <p className="text-base text-muted-foreground leading-relaxed font-light">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-sm font-medium tracking-widest uppercase text-foreground/50 mb-8">
              Education
            </h2>
            <div className="space-y-8">
              {portfolioData.education.map((edu, i) => (
                <div key={i}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2 gap-2">
                    <h3 className="text-lg font-medium text-foreground">{edu.degree}</h3>
                    <span className="text-sm text-muted-foreground font-light">{edu.period}</span>
                  </div>
                  <div className="text-base text-muted-foreground font-light">
                    {edu.institution}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-sm font-medium tracking-widest uppercase text-foreground/50 mb-8">
              Inquiries
            </h2>
            <div className="glass-card p-8 md:p-10 rounded-3xl">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                            Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Jane Doe"
                              className="h-12 bg-background/50 border-border/40 focus-visible:ring-1 focus-visible:ring-foreground/20 rounded-xl transition-colors"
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
                          <FormLabel className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="jane@example.com"
                              className="h-12 bg-background/50 border-border/40 focus-visible:ring-1 focus-visible:ring-foreground/20 rounded-xl transition-colors"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                          Message
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="How can we collaborate?"
                            className="min-h-[120px] bg-background/50 resize-y border-border/40 focus-visible:ring-1 focus-visible:ring-foreground/20 rounded-xl py-4 transition-colors"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full sm:w-auto h-12 px-8 bg-foreground text-background hover:bg-foreground/90 rounded-full font-medium transition-all"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Form>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default About
