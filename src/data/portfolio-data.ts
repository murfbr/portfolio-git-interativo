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
  language: string
  stars: number
  forks: number
  updatedAt: string
  html_url: string
  homepage?: string
  topics: string[]
  readme: string
  maintenanceStatus: MaintenanceStatus
  maintenanceLogs: MaintenanceLog[]
  securityAudits: SecurityAudit[]
}

export const portfolioData = {
  profile: {
    name: 'Alexandre Silva',
    username: 'alexandre.dev',
    role: 'Software Engineer',
    roleHighlight: 'Vibecoding Specialist',
    shortBio:
      'Designing and building high-performance digital infrastructure. Architecting elegant solutions on Google Cloud Platform and Firestore.',
    fullBio: `Hello. I am Alexandre, a software engineer obsessed with clean architecture, robust security protocols, and raw performance.\n\nWith a deep focus on Google Cloud Platform and Firestore, I build resilient backend architectures seamlessly integrated with modern frontend frameworks.\n\nMy philosophy is simple: write less code, build faster, and ensure every micro-interaction feels effortless. I specialize in the "Vibecoding" approach—optimizing for speed, elegance, and developer experience.`,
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
    'Serverless',
    'Firebase',
    'Pub/Sub',
    'GraphQL',
    'Redis',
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
        'Architected high-throughput data pipelines using GCP Pub/Sub and Firestore. Improved query performance by 40% globally.',
    },
    {
      company: 'VibeWorks',
      role: 'Full Stack Developer',
      period: '2020 - 2022',
      description:
        'Built real-time collaborative applications leveraging Firebase and React. Implemented optimistic UI patterns for seamless user experiences.',
    },
  ],
}

export const projectsData: Project[] = [
  {
    id: 'gcp-1',
    name: 'Realtime Sync Engine',
    description:
      'A high-performance synchronization layer built on a robust Firestore foundation. Delivers seamless state management with optimistic updates and robust offline persistence for mission-critical applications.',
    language: 'TypeScript',
    stars: 842,
    forks: 125,
    updatedAt: '2024-01-15T10:00:00Z',
    html_url: 'https://github.com',
    homepage: 'https://sync.demo.com',
    topics: ['firestore', 'gcp', 'vibecoding', 'typescript', 'realtime'],
    maintenanceStatus: 'Active',
    maintenanceLogs: [
      { date: '2024-01-10', version: 'v3.1.0', description: 'Optimized Firestore batched writes.' },
      {
        date: '2023-12-05',
        version: 'v3.0.0',
        description: 'Complete architecture overhaul for GCP Cloud Run.',
      },
    ],
    securityAudits: [
      {
        date: '2024-01-12',
        status: 'Passed',
        findings: 'Firestore security rules thoroughly audited. No data leaks detected.',
      },
    ],
    readme: `# Realtime Sync Engine\n\nSeamless synchronization leveraging Firestore.`,
  },
  {
    id: 'gcp-2',
    name: 'Vibe Analytics',
    description:
      'An elegant analytics dashboard designed to render massive datasets effortlessly. Leveraging the sheer power of GCP BigQuery for deep data aggregation, seamlessly piped into Firestore for sub-second live client updates.',
    language: 'React',
    stars: 530,
    forks: 89,
    updatedAt: '2023-11-20T14:30:00Z',
    html_url: 'https://github.com',
    topics: ['react', 'bigquery', 'firestore', 'dashboard'],
    maintenanceStatus: 'Stable',
    maintenanceLogs: [
      {
        date: '2023-11-15',
        version: 'v2.5.2',
        description: 'Improved rendering performance for large charts.',
      },
    ],
    securityAudits: [
      {
        date: '2023-10-18',
        status: 'Passed',
        findings: 'IAM roles correctly scoped. Read-only access verified.',
      },
    ],
    readme: `# Vibe Analytics\n\nBeautiful insights, blazing fast.`,
  },
  {
    id: 'gcp-3',
    name: 'Cloud Native Identity',
    description:
      'A sophisticated identity and access management solution integrated flawlessly with GCP Identity Platform. Provides a frictionless authentication experience while enforcing rigorous zero-trust security principles.',
    language: 'TypeScript',
    stars: 428,
    forks: 64,
    updatedAt: '2023-12-01T09:15:00Z',
    html_url: 'https://github.com',
    homepage: 'https://auth.demo',
    topics: ['firebase-auth', 'security', 'gcp', 'iam'],
    maintenanceStatus: 'Active',
    maintenanceLogs: [
      {
        date: '2023-12-01',
        version: 'v1.9.0',
        description: 'Added support for passkeys and WebAuthn.',
      },
    ],
    securityAudits: [
      {
        date: '2023-11-30',
        status: 'Passed',
        findings: 'OAuth flows verified against OWASP standards.',
      },
    ],
    readme: `# Cloud Native Auth\n\nSecure, scalable identity.`,
  },
  {
    id: 'gcp-4',
    name: 'Serverless Media Pipeline',
    description:
      'An automated, highly-available media processing pipeline. Orchestrated purely through Google Cloud Functions and Cloud Storage, it processes thousands of assets concurrently with minimal latency and zero operational overhead.',
    language: 'Node.js',
    stars: 312,
    forks: 40,
    updatedAt: '2023-11-28T16:45:00Z',
    html_url: 'https://github.com',
    topics: ['gcp', 'cloud-functions', 'serverless', 'nodejs'],
    maintenanceStatus: 'Stable',
    maintenanceLogs: [
      {
        date: '2023-10-10',
        version: 'v2.0.0',
        description: 'Migrated from Gen 1 to Gen 2 Cloud Functions.',
      },
    ],
    securityAudits: [
      {
        date: '2023-11-26',
        status: 'Passed',
        findings: 'Bucket permissions strictly enforced to private access only.',
      },
    ],
    readme: `# Serverless Image Pipeline\n\nEffortless asset optimization.`,
  },
]
