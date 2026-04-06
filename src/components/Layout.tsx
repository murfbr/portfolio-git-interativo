import { Outlet } from 'react-router-dom'
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from './AppSidebar'
import { CommandMenu } from './CommandMenu'

export default function Layout() {
  return (
    <SidebarProvider defaultOpen>
      <AppSidebar />
      <SidebarInset className="bg-background min-h-screen flex flex-col relative overflow-hidden">
        {/* Subtle radial gradient background */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))] pointer-events-none"></div>

        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/40 px-4 bg-background/60 backdrop-blur-md sticky top-0 z-50 supports-[backdrop-filter]:bg-background/40">
          <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
          <div className="flex-1" />
          <CommandMenu />
        </header>
        <main className="flex-1 p-4 md:p-8 animate-fade-in overflow-x-hidden">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
