import { Outlet } from 'react-router-dom'
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from './AppSidebar'
import { CommandMenu } from './CommandMenu'

export default function Layout() {
  return (
    <SidebarProvider defaultOpen>
      <AppSidebar />
      <SidebarInset className="bg-background min-h-screen flex flex-col relative overflow-hidden">
        {/* Vibe-coder grid background */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/50 px-4 bg-background/50 backdrop-blur-sm sticky top-0 z-50">
          <SidebarTrigger />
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
