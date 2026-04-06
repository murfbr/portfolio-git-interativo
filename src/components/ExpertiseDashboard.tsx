import { Database, Cloud, Shield, Zap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { portfolioData } from '@/data/portfolio-data'
import { Badge } from '@/components/ui/badge'

export function ExpertiseDashboard() {
  const expertises = [
    {
      title: 'Firestore Architecture',
      description:
        'Designing highly scalable NoSQL schemas, optimizing real-time listeners, and ensuring data consistency across distributed systems.',
      icon: Database,
    },
    {
      title: 'Google Cloud Platform',
      description:
        'Deploying serverless infrastructure with Cloud Functions, Pub/Sub, and Cloud Run for zero-downtime applications.',
      icon: Cloud,
    },
    {
      title: 'Security & IAM',
      description:
        'Implementing strict Firestore security rules, OAuth2 flows, and role-based access control (RBAC) via Google Identity.',
      icon: Shield,
    },
    {
      title: 'Vibecoding',
      description:
        'Optimizing developer experience and application performance. Delivering fluid UI/UX with modern tooling and minimal overhead.',
      icon: Zap,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {expertises.map((item) => (
          <Card
            key={item.title}
            className="glass-card bg-card/40 border-border/40 hover:bg-card/60 transition-colors rounded-2xl shadow-sm"
          >
            <CardHeader className="pb-3 flex flex-row items-center gap-3">
              <div className="p-2.5 bg-primary/10 rounded-xl">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-base font-semibold m-0">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card bg-card/40 border-border/40 rounded-2xl shadow-sm">
        <CardHeader className="pb-4 border-b border-border/30">
          <CardTitle className="text-sm font-medium text-foreground tracking-wide flex items-center gap-2">
            <Zap className="h-4 w-4 text-muted-foreground" />
            CORE TECHNOLOGIES
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-2.5">
            {portfolioData.techStack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="bg-secondary/60 hover:bg-secondary text-secondary-foreground font-medium px-3 py-1 text-sm rounded-lg transition-colors"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
