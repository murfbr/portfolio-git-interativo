import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { portfolioData } from '@/data/portfolio-data'

export function Footer() {
  return (
    <footer className="w-full border-t border-border/30 bg-background/50 backdrop-blur-md py-12 mt-auto">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-sm text-muted-foreground font-light">
            &copy; {new Date().getFullYear()} {portfolioData.profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={portfolioData.profile.twitter}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Twitter className="h-4 w-4" />
            <span className="sr-only">Twitter</span>
          </a>
          <a
            href={portfolioData.profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="h-4 w-4" />
            <span className="sr-only">GitHub</span>
          </a>
          <a
            href={portfolioData.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="h-4 w-4" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a
            href={`mailto:${portfolioData.profile.email}`}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
