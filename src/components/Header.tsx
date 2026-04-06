import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { ThemeToggle } from './ThemeToggle'
import { portfolioData } from '@/data/portfolio-data'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
]

export function Header() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'glass-header' : 'bg-transparent border-transparent',
      )}
    >
      <div className="max-w-[1400px] mx-auto flex h-16 items-center justify-between px-6 md:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 group hover:opacity-80 transition-opacity"
        >
          <div className="w-6 h-6 rounded-full bg-foreground flex items-center justify-center shadow-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-background" />
          </div>
          <span className="font-semibold text-sm tracking-tight text-foreground">
            {portfolioData.profile.username}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'text-sm font-medium transition-all hover:text-foreground relative py-1',
                  isActive ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {item.name}
                {isActive && (
                  <span className="absolute -bottom-[22px] left-0 w-full h-[2px] bg-foreground animate-fade-in rounded-t-full" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Button
            asChild
            variant="default"
            size="sm"
            className="hidden sm:inline-flex rounded-full px-5 h-9 font-medium shadow-sm bg-foreground text-background hover:bg-foreground/90"
          >
            <a href={`mailto:${portfolioData.profile.email}`}>Contact</a>
          </Button>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-transparent -mr-2 text-foreground"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="top"
              className="w-full h-auto bg-background/95 backdrop-blur-xl border-b-border/40 px-6 py-8 shadow-2xl"
            >
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex justify-between items-center mb-10">
                <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-foreground flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-background" />
                  </div>
                  <span className="font-semibold text-sm tracking-tight text-foreground">
                    {portfolioData.profile.username}
                  </span>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="-mr-2 text-foreground hover:bg-transparent"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="flex flex-col gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'text-2xl font-semibold tracking-tight transition-colors hover:text-foreground',
                      location.pathname === item.path ? 'text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="h-px bg-border/40 my-2" />
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="text-lg font-medium text-foreground py-2"
                >
                  Contact Me
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
