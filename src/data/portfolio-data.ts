export type MaintenanceStatus = 'Active' | 'Stable' | 'Updating' | 'Archived'

export type MaintenanceLog = {
  date: string
  version: string
  description: string
}

export type SecurityAudit = {
  date: string
  status: 'Passed' | 'Warning' | 'Failed'
  findings: string
}

export type Project = {
  id: string
  name: string
  description: string
  impact: string
  year: string
  link?: string
  // Legacy fields preserved to avoid breaking generic layouts
  language?: string
  stars?: number
  forks?: number
  updatedAt?: string
  html_url?: string
  homepage?: string
  topics?: string[]
  readme?: string
  maintenanceStatus?: MaintenanceStatus
  maintenanceLogs?: MaintenanceLog[]
  securityAudits?: SecurityAudit[]
}

export const portfolioData = {
  profile: {
    name: 'Alexandre Silva',
    username: 'alexandre.',
    role: 'Design Engineer',
    roleHighlight: 'Vibecoding & Infrastructure',
    shortBio:
      'Crafting digital experiences where minimal design meets high-performance infrastructure. Architecting elegant solutions powered by Google Cloud and Firestore.',
    fullBio:
      'I am Alexandre, a design engineer bridging the gap between sophisticated aesthetics and robust infrastructure.\n\nMy approach centers on "Vibecoding"—a philosophy that prioritizes developer experience, intuitive design, and raw performance. By leveraging the immense scalability of Google Cloud Platform and the real-time synchronization capabilities of Firestore, I build systems that are invisible to the user yet foundational to the experience.\n\nThe goal is simple: eliminate friction, remove visual and technical clutter, and deliver products that feel effortlessly fluid.',
    email: 'hello@example.com',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    avatarUrl: 'https://img.usecurling.com/ppl/large?gender=male&seed=124',
  },
  stats: {
    totalRepos: 48,
    totalStars: 2150,
    contributions: 1420,
    followers: 340,
  },
  featuredProjectIds: ['gcp-1', 'gcp-2', 'gcp-3'],
  techStack: [
    'Firestore',
    'Google Cloud',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'Tailwind CSS',
  ],
  education: [
    {
      institution: 'Federal University of Technology',
      degree: 'B.S. Computer Science',
      period: '2016 - 2020',
    },
    {
      institution: 'Google Cloud Certified',
      degree: 'Professional Cloud Architect',
      period: '2022',
    },
  ],
  experience: [
    {
      company: 'Cloud Native Inc.',
      role: 'Senior Software Engineer',
      period: '2022 - Present',
      description:
        'Architecting high-throughput data pipelines and seamless user interfaces. Driving global performance optimizations through elegant system design.',
    },
    {
      company: 'VibeWorks',
      role: 'Design Engineer',
      period: '2020 - 2022',
      description:
        'Designed and built real-time collaborative platforms. Implemented fluid, optimistic UI patterns ensuring zero-latency perceived performance.',
    },
  ],
}

export const projectsData: Project[] = [
  {
    id: 'gcp-1',
    name: 'Realtime Sync Engine',
    description:
      'A seamless synchronization layer providing effortless state management and robust offline persistence.',
    impact:
      'Enabled real-time collaboration for over 10,000 concurrent users with sub-50ms latency, leveraging Firestore’s optimized data streams.',
    year: '2024',
    link: 'https://sync.demo.com',
    language: 'TypeScript',
    stars: 842,
    forks: 125,
    updatedAt: '2024-01-15T10:00:00Z',
    html_url: 'https://github.com',
    topics: ['architecture', 'realtime', 'infrastructure'],
    readme:
      'The architecture prioritizes data consistency and optimistic UI updates, abstracting the complexity of network layers into a clean, developer-friendly interface.',
  },
  {
    id: 'gcp-2',
    name: 'Vibe Analytics',
    description:
      'An elegant dashboard designed to aggregate and render massive datasets with uncompromising fluidity.',
    impact:
      'Reduced complex query resolution times from minutes to seconds by piping Google Cloud analytics directly into a real-time cache layer.',
    year: '2023',
    language: 'TypeScript',
    stars: 530,
    forks: 89,
    updatedAt: '2023-11-20T14:30:00Z',
    html_url: 'https://github.com',
    topics: ['analytics', 'data-visualization', 'performance'],
    readme:
      'Built to handle millions of data points, ensuring the visual layer remains perfectly fluid at 60fps regardless of the underlying data volume.',
  },
  {
    id: 'gcp-3',
    name: 'Cloud Native Identity',
    description:
      'A frictionless authentication experience enforcing zero-trust security without compromising user flow.',
    impact:
      'Streamlined user onboarding, increasing conversion rates by 24% while adhering strictly to sophisticated cloud security protocols.',
    year: '2023',
    link: 'https://auth.demo.com',
    language: 'TypeScript',
    stars: 428,
    forks: 64,
    updatedAt: '2023-12-01T09:15:00Z',
    html_url: 'https://github.com',
    topics: ['security', 'identity', 'cloud'],
    readme:
      'Focuses on progressive profiling and invisible security checks, abstracting complex OAuth flows into a single, seamless interaction.',
  },
  {
    id: 'gcp-4',
    name: 'Serverless Media Pipeline',
    description:
      'An automated, highly-available processing pipeline orchestrated entirely through serverless architecture.',
    impact:
      'Processed millions of assets concurrently with zero operational overhead, dynamically scaling to meet unpredictable workloads.',
    year: '2023',
    language: 'TypeScript',
    stars: 312,
    forks: 40,
    updatedAt: '2023-11-28T16:45:00Z',
    html_url: 'https://github.com',
    topics: ['serverless', 'automation', 'cloud'],
    readme:
      'A highly resilient event-driven pipeline that guarantees exactly-once processing while scaling from zero to thousands of instances in milliseconds.',
  },
]
