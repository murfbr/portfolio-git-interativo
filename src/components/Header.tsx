import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Github, Menu, Terminal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { ThemeToggle } from './ThemeToggle'
import { portfolioData } from '@/data/portfolio-data'
import { cn } from '@/lib/utils'

const navItems = [
  { name: '~/home', path: '/' },
  { name: '~/projects', path: '/projects' },
  { name: '~/sec-ops', path: '/security' },
  { name: '~/about', path: '/about' },
]

export function Header() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full glass-header border-b-primary/20">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Terminal className="h-6 w-6 text-primary group-hover:animate-pulse-subtle" />
          <span className="font-display font-bold text-lg hidden sm:inline-block terminal-cursor">
            {portfolioData.profile.username}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'text-sm transition-colors hover:text-primary relative py-1',
                location.pathname === item.path
                  ? 'text-primary font-bold'
                  : 'text-muted-foreground',
              )}
            >
              {item.name}
              {location.pathname === item.path && (
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-primary animate-fade-in" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button
            variant="outline"
            size="icon"
            asChild
            className="hidden sm:flex border-primary/20 hover:border-primary hover:text-primary hover:bg-primary/10 transition-colors"
          >
            <a href={portfolioData.profile.github} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[80vw] sm:w-[350px] border-l-primary/20 bg-background/95 backdrop-blur-xl"
            >
              <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
              <div className="flex flex-col gap-8 mt-8">
                <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2">
                  <Terminal className="h-6 w-6 text-primary" />
                  <span className="font-display font-bold text-xl terminal-cursor">
                    {portfolioData.profile.username}
                  </span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'text-lg transition-colors hover:text-primary p-2 border border-transparent hover:border-primary/20 hover:bg-primary/5',
                        location.pathname === item.path
                          ? 'text-primary border-primary/20 bg-primary/10'
                          : 'text-muted-foreground',
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <a
                    href={portfolioData.profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-lg text-muted-foreground hover:text-primary p-2 border border-transparent hover:border-primary/20 hover:bg-primary/5 mt-4"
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
