import { Outlet } from 'react-router-dom'
import { Header } from './Header'

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative selection:bg-foreground/20 selection:text-foreground">
      {/* Sleek Vercel-like background glows */}
      <div className="absolute inset-0 z-[-1] flex justify-center pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] w-[120%] h-[50vh] bg-[radial-gradient(ellipse_at_top,rgba(120,119,198,0.15),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_70%)]"></div>
        <div className="absolute top-0 w-full h-full bg-grid-black dark:bg-grid-white [mask-image:linear-gradient(to_bottom,white,transparent_80%)] opacity-30"></div>
      </div>

      <Header />

      <main className="flex-1 flex flex-col items-center w-full max-w-[1400px] mx-auto px-6 md:px-8 py-12 md:py-24 animate-fade-in-up">
        <div className="w-full">
          <Outlet />
        </div>
      </main>

      <footer className="w-full py-8 border-t border-border/40 mt-auto bg-background/50 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground font-light">
          <p>© {new Date().getFullYear()} Alexandre Silva. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              GitHub
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
