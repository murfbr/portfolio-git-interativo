import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { portfolioData } from '@/data/portfolio-data'

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background py-8 mt-auto">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {portfolioData.profile.name}. Todos os direitos
            reservados.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Construído com <span className="text-red-500">♥</span> e React.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={portfolioData.profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a
            href={portfolioData.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a
            href={portfolioData.profile.twitter}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Twitter className="h-5 w-5" />
            <span className="sr-only">Twitter</span>
          </a>
          <a
            href={`mailto:${portfolioData.profile.email}`}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="h-5 w-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
