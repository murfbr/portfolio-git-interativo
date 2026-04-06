import { useState } from 'react'
import { Code2 } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { portfolioData } from '@/data/portfolio-data'

export function TechStackViewer() {
  const [view, setView] = useState<'json' | 'yaml'>('json')

  return (
    <Card className="glass-card border-border/50 bg-card/20 overflow-hidden h-full flex flex-col">
      <CardHeader className="bg-muted/10 border-b border-border/30 p-3 flex flex-row items-center justify-between shrink-0">
        <CardTitle className="text-sm font-mono flex items-center gap-2 text-muted-foreground">
          <Code2 className="h-4 w-4 text-primary" />
          config/tech_stack.{view}
        </CardTitle>
        <div className="flex gap-2">
          <button
            onClick={() => setView('json')}
            className={`text-xs font-mono px-2 py-1 rounded-sm transition-colors ${view === 'json' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:bg-muted/50'}`}
          >
            .json
          </button>
          <button
            onClick={() => setView('yaml')}
            className={`text-xs font-mono px-2 py-1 rounded-sm transition-colors ${view === 'yaml' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:bg-muted/50'}`}
          >
            .yaml
          </button>
        </div>
      </CardHeader>
      <CardContent className="p-4 bg-[#0d1117]/80 font-mono text-sm overflow-x-auto flex-1">
        {view === 'json' ? (
          <pre className="text-muted-foreground">
            <span className="text-muted-foreground">{'{'}</span>
            <br />
            {'  '}
            <span className="text-blue-400">"skills"</span>
            <span className="text-muted-foreground">: [</span>
            <br />
            {portfolioData.techStack.map((tech, i) => (
              <span key={tech}>
                {'    '}
                <span className="text-green-400">"{tech}"</span>
                <span className="text-muted-foreground">
                  {i < portfolioData.techStack.length - 1 ? ',' : ''}
                </span>
                <br />
              </span>
            ))}
            {'  '}
            <span className="text-muted-foreground">{']'}</span>
            <br />
            <span className="text-muted-foreground">{'}'}</span>
          </pre>
        ) : (
          <pre className="text-muted-foreground">
            <span className="text-blue-400">skills:</span>
            <br />
            {portfolioData.techStack.map((tech) => (
              <span key={tech}>
                {'  '}
                <span className="text-muted-foreground">-</span>{' '}
                <span className="text-green-400">"{tech}"</span>
                <br />
              </span>
            ))}
          </pre>
        )}
      </CardContent>
    </Card>
  )
}
