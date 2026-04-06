import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Github, Menu, Command } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { ThemeToggle } from './ThemeToggle'
import { portfolioData } from '@/data/portfolio-data'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Security', path: '/security' },
  { name: 'About', path: '/about' },
]

export function Header() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full glass-header">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:scale-105 transition-transform">
            <Command className="h-4 w-4" />
          </div>
          <span className="font-semibold text-base hidden sm:inline-block tracking-tight">
            {portfolioData.profile.username}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-foreground relative py-1',
                location.pathname === item.path ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              {item.name}
              {location.pathname === item.path && (
                <span className="absolute -bottom-[21px] left-0 w-full h-[2px] bg-foreground animate-fade-in rounded-t-full" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Button
            variant="ghost"
            size="icon"
            asChild
            className="hidden sm:flex hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors rounded-full"
          >
            <a href={portfolioData.profile.github} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="hover:text-foreground rounded-full">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[80vw] sm:w-[350px] bg-background/95 backdrop-blur-xl border-l-border/40"
            >
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-8 mt-8">
                <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
                  <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                    <Command className="h-5 w-5" />
                  </div>
                  <span className="font-semibold text-lg tracking-tight">
                    {portfolioData.profile.username}
                  </span>
                </Link>
                <nav className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'text-base font-medium transition-colors hover:text-foreground px-4 py-3 rounded-xl',
                        location.pathname === item.path
                          ? 'bg-secondary text-foreground'
                          : 'text-muted-foreground hover:bg-secondary/50',
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="h-px bg-border/50 my-2" />
                  <a
                    href={portfolioData.profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 px-4 py-3 rounded-xl transition-colors"
                  >
                    <Github className="h-5 w-5" />
                    GitHub
                  </a>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
