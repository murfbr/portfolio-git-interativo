import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative selection:bg-foreground/10 selection:text-foreground">
      {/* Subtle modern radial gradients */}
      <div className="absolute inset-0 z-[-1] flex justify-center pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] w-[120%] h-[70vh] bg-[radial-gradient(ellipse_at_top,rgba(150,150,150,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_70%)]"></div>
      </div>

      <Header />

      <main className="flex-1 flex flex-col items-center w-full max-w-[1400px] mx-auto px-6 md:px-8 pt-24 pb-12 md:pb-24 animate-fade-in-up">
        <div className="w-full">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  )
}
