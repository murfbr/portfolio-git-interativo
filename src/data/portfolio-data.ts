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
    username: 'root@dev',
    role: 'Full Stack Engineer & SecOps Enthusiast',
    shortBio:
      'Initializing system... \nBuilding resilient, secure, and high-performance digital infrastructure. \nSpecialist in TypeScript, Node.js, and Cloud Architecture.',
    fullBio: `> whoami\n\nHello, world. I am Alexandre, a software engineer obsessed with clean architecture, robust security protocols, and raw performance.\n\nWith over 5 years of experience in the trenches of web development, I've built everything from high-concurrency API gateways to pixel-perfect, accessible frontends.\n\nI believe that code is only as good as its maintainability and security posture. When I'm not optimizing queries or patching vulnerabilities, I'm contributing to open-source or deep-diving into the latest cryptographic standards.`,
    email: 'alexandre.dev@example.com',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    avatarUrl: 'https://img.usecurling.com/ppl/large?gender=male&seed=123',
  },
  stats: {
    totalRepos: 42,
    totalStars: 1250,
    contributions: 843,
    followers: 128,
  },
  featuredProjectIds: ['repo-1', 'repo-2', 'repo-4'],
  techStack: [
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'Go',
    'PostgreSQL',
    'Supabase',
    'Docker',
    'Kubernetes',
    'AWS',
    'Git',
    'Linux',
  ],
  education: [
    {
      institution: 'Federal University of Technology',
      degree: 'B.S. Computer Science',
      period: '2016 - 2020',
    },
    {
      institution: 'Offensive Security',
      degree: 'OSCP Certification',
      period: '2021',
    },
  ],
  experience: [
    {
      company: 'Tech Solutions S.A.',
      role: 'Senior Frontend Engineer / Security Lead',
      period: '2022 - Present',
      description:
        'Leading the development of corporate systems with strict security compliances. Implementing end-to-end encryption for sensitive data flows.',
    },
    {
      company: 'StartupInnova',
      role: 'Full Stack Developer',
      period: '2020 - 2022',
      description:
        'Architected REST APIs with Node.js and maintained the primary PostgreSQL databases.',
    },
  ],
}

export const projectsData: Project[] = [
  {
    id: 'repo-1',
    name: 'ecommerce-dashboard',
    description:
      'A comprehensive admin panel for e-commerce built with React and Tailwind CSS. Features real-time sales charts and secure inventory management.',
    language: 'TypeScript',
    stars: 342,
    forks: 45,
    updatedAt: '2023-11-15T10:00:00Z',
    html_url: 'https://github.com',
    homepage: 'https://demo-dashboard.com',
    topics: ['react', 'dashboard', 'tailwind', 'typescript', 'supabase'],
    maintenanceStatus: 'Active',
    maintenanceLogs: [
      { date: '2023-11-10', version: 'v2.1.0', description: 'Migrated auth to Supabase.' },
      {
        date: '2023-10-05',
        version: 'v2.0.0',
        description: 'Complete UI overhaul with Shadcn UI.',
      },
    ],
    securityAudits: [
      {
        date: '2023-11-12',
        status: 'Passed',
        findings: 'No critical vulnerabilities. Updated JWT handling.',
      },
      {
        date: '2023-09-01',
        status: 'Warning',
        findings: 'Outdated dependencies flagged by Dependabot. Resolved in v2.0.0.',
      },
    ],
    readme: `# E-commerce Dashboard\n\nA modern, secure admin panel.\n\n## Features\n- Role-Based Access Control (RBAC)\n- Real-time Analytics\n- End-to-end type safety`,
  },
  {
    id: 'repo-2',
    name: 'api-gateway-node',
    description:
      'High-performance API Gateway in Node.js supporting rate limiting, load balancing, and Redis caching. Designed to withstand DDoS attempts.',
    language: 'JavaScript',
    stars: 215,
    forks: 89,
    updatedAt: '2023-10-20T14:30:00Z',
    html_url: 'https://github.com',
    topics: ['nodejs', 'api-gateway', 'redis', 'security'],
    maintenanceStatus: 'Stable',
    maintenanceLogs: [
      {
        date: '2023-10-15',
        version: 'v1.5.2',
        description: 'Patched ReDoS vulnerability in regex parser.',
      },
      {
        date: '2023-08-20',
        version: 'v1.5.0',
        description: 'Added dynamic rate limiting strategies.',
      },
    ],
    securityAudits: [
      {
        date: '2023-10-18',
        status: 'Passed',
        findings: 'Penetration test passed for common OWASP Top 10 vectors.',
      },
    ],
    readme: `# API Gateway\n\nRobust orchestration for microservices.\n\n## Usage\n\`\`\`bash\nnpm install\nnpm run start\n\`\`\``,
  },
  {
    id: 'repo-3',
    name: 'vibe-coder-portfolio',
    description:
      'Minimalist, terminal-themed portfolio template built with React, Vite, and Shadcn UI. Optimized for performance and developer aesthetics.',
    language: 'TypeScript',
    stars: 128,
    forks: 34,
    updatedAt: '2023-12-01T09:15:00Z',
    html_url: 'https://github.com',
    homepage: 'https://portfolio.demo',
    topics: ['react', 'portfolio', 'terminal-theme'],
    maintenanceStatus: 'Updating',
    maintenanceLogs: [
      {
        date: '2023-12-01',
        version: 'v0.9.0',
        description: 'Implementing Security & Ops dashboard view.',
      },
    ],
    securityAudits: [
      {
        date: '2023-11-30',
        status: 'Passed',
        findings: 'Static site evaluation: zero dynamic attack vectors exposed.',
      },
    ],
    readme: `# Vibe Coder Portfolio\n\nShowcase your Git projects with style.`,
  },
  {
    id: 'repo-4',
    name: 'go-auth-microservice',
    description:
      'A standalone authentication microservice written in Go. Handles JWT issuance, revocation, and OAuth2 flows with minimal latency.',
    language: 'Go',
    stars: 512,
    forks: 120,
    updatedAt: '2023-11-28T16:45:00Z',
    html_url: 'https://github.com',
    topics: ['go', 'auth', 'microservice', 'jwt'],
    maintenanceStatus: 'Active',
    maintenanceLogs: [
      {
        date: '2023-11-25',
        version: 'v3.1.0',
        description: 'Added support for passkeys (WebAuthn).',
      },
      {
        date: '2023-10-10',
        version: 'v3.0.0',
        description: 'Rewrote token storage engine to use encrypted Redis.',
      },
    ],
    securityAudits: [
      {
        date: '2023-11-26',
        status: 'Passed',
        findings: 'Cryptographic review of token generation passed.',
      },
      {
        date: '2023-09-15',
        status: 'Failed',
        findings:
          'Discovered timing attack vulnerability in signature verification. Patched immediately.',
      },
    ],
    readme: `# Go Auth Service\n\nBlazing fast authentication.`,
  },
  {
    id: 'repo-5',
    name: 'legacy-php-forum',
    description:
      'An old forum engine from my early days. Kept around as a historical artifact and a reminder of why we migrated to modern stacks.',
    language: 'PHP',
    stars: 89,
    forks: 12,
    updatedAt: '2020-09-05T11:20:00Z',
    html_url: 'https://github.com',
    topics: ['php', 'legacy', 'archived'],
    maintenanceStatus: 'Archived',
    maintenanceLogs: [
      {
        date: '2020-09-05',
        version: 'v1.12.4',
        description: 'Final security patch applied. Project marked as read-only.',
      },
    ],
    securityAudits: [
      {
        date: '2020-09-01',
        status: 'Warning',
        findings: 'Multiple legacy dependencies. Do not use in production.',
      },
    ],
    readme: `# Legacy Forum\n\n**ARCHIVED**. Please use modern alternatives.`,
  },
]
