import { Database, Cloud, Shield, Zap } from 'lucide-react'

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
        'Deploying elegant serverless infrastructure with Cloud Functions, Pub/Sub, and Cloud Run for zero-downtime applications.',
      icon: Cloud,
    },
    {
      title: 'Security & Identity',
      description:
        'Implementing strict Firestore security rules, rigorous OAuth2 flows, and robust role-based access control via Google Identity.',
      icon: Shield,
    },
    {
      title: 'Vibecoding Approach',
      description:
        'Optimizing developer experience and application performance. Delivering fluid UI/UX with modern tooling and absolute minimal overhead.',
      icon: Zap,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      {expertises.map((item) => (
        <div
          key={item.title}
          className="group relative flex flex-col p-8 md:p-10 rounded-3xl bg-secondary/20 border border-border/40 hover:bg-secondary/40 transition-colors duration-500 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none">
            <item.icon className="h-40 w-40 transform translate-x-4 -translate-y-4" />
          </div>
          <div className="mb-6 inline-flex p-3 rounded-2xl bg-background/50 border border-border/50 text-foreground shadow-sm relative z-10 w-fit">
            <item.icon className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-foreground mb-3 relative z-10">
            {item.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed font-light relative z-10">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  )
}
