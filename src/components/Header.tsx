import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Github, Menu, Terminal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { ThemeToggle } from './ThemeToggle'
import { portfolioData } from '@/data/portfolio-data'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Início', path: '/' },
  { name: 'Projetos', path: '/projects' },
  { name: 'Sobre', path: '/about' },
]

export function Header() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full glass-header">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Terminal className="h-6 w-6 text-primary group-hover:animate-pulse-subtle" />
          <span className="font-display font-bold text-lg hidden sm:inline-block">
            {portfolioData.profile.name.split(' ')[0]}
            <span className="text-primary">.dev</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary relative py-1',
                location.pathname === item.path ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              {item.name}
              {location.pathname === item.path && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full animate-fade-in" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button variant="outline" size="icon" asChild className="hidden sm:flex rounded-full">
            <a href={portfolioData.profile.github} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80vw] sm:w-[350px]">
              <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
              <div className="flex flex-col gap-8 mt-8">
                <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2">
                  <Terminal className="h-6 w-6 text-primary" />
                  <span className="font-display font-bold text-xl">Menu</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'text-lg font-medium transition-colors hover:text-primary p-2 rounded-md',
                        location.pathname === item.path
                          ? 'bg-primary/10 text-primary'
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
                    className="flex items-center gap-2 text-lg font-medium text-muted-foreground hover:text-primary p-2"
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
