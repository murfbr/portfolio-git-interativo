import { GitCommit, Activity, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { projectsData } from '@/data/portfolio-data'

export function MaintenanceLogs() {
  const allLogs = projectsData
    .flatMap((p) =>
      p.maintenanceLogs.map((log) => ({ ...log, projectName: p.name, projectId: p.id })),
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  return (
    <Card className="glass-card border-border/50 bg-card/20 overflow-hidden h-full flex flex-col">
      <CardHeader className="bg-muted/10 border-b border-border/30 p-3 shrink-0">
        <CardTitle className="text-sm font-mono flex items-center gap-2 text-muted-foreground">
          <Activity className="h-4 w-4 text-primary" />
          system_logs.tail
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 flex-1 overflow-y-auto">
        <div className="space-y-4">
          {allLogs.map((log, i) => (
            <div key={`${log.projectId}-${i}`} className="flex gap-4 relative">
              {i !== allLogs.length - 1 && (
                <div className="absolute top-6 left-[11px] bottom-[-1rem] w-px bg-border/50"></div>
              )}
              <div className="relative z-10 bg-background rounded-full p-1 border border-border/50 mt-0.5 self-start">
                <GitCommit className="h-3 w-3 text-primary" />
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-primary truncate max-w-[150px] sm:max-w-xs">
                    {log.projectName}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono shrink-0">
                    <Clock className="h-3 w-3" />
                    {log.date}
                  </div>
                </div>
                <div className="flex items-start gap-2 flex-col sm:flex-row">
                  <span className="text-[10px] font-mono border border-border/50 px-1.5 py-0.5 rounded-sm bg-muted/20 shrink-0">
                    {log.version}
                  </span>
                  <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                    {log.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
