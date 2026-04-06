import { Link, useLocation } from 'react-router-dom'
import { Home, FolderGit2, Shield, Terminal } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar'
import { portfolioData } from '@/data/portfolio-data'

const navItems = [
  { title: 'readme.md', url: '/', icon: Home },
  { title: 'repositories', url: '/projects', icon: FolderGit2 },
  { title: 'security_policy.md', url: '/security', icon: Shield },
]

export function AppSidebar() {
  const location = useLocation()
  const { setOpenMobile } = useSidebar()

  return (
    <Sidebar
      variant="inset"
      collapsible="icon"
      className="border-r border-border/50 bg-card/50 backdrop-blur-md"
    >
      <SidebarHeader className="border-b border-border/50 p-4 h-14 flex items-center justify-center">
        <div className="flex items-center gap-2 font-mono w-full">
          <Terminal className="h-5 w-5 text-primary shrink-0" />
          <span className="font-bold text-sm tracking-tight hidden group-data-[collapsible=icon]:hidden md:block truncate">
            {portfolioData.profile.username}
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
            ~/Explorer
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    tooltip={item.title}
                    onClick={() => setOpenMobile(false)}
                  >
                    <Link to={item.url} className="font-mono text-sm">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-border/50 p-4 font-mono text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
          <span className="hidden group-data-[collapsible=icon]:hidden md:inline">SYS.ONLINE</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
