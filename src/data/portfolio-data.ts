export const portfolioData = {
  profile: {
    name: 'Alexandre Silva',
    role: 'Desenvolvedor Full Stack & Entusiasta de Código',
    shortBio:
      'Transformando ideias complexas em experiências digitais elegantes e escaláveis. Especialista em React, Node.js e ecossistema TypeScript.',
    fullBio: `Olá! Sou o Alexandre, um desenvolvedor de software apaixonado por criar soluções que impactam positivamente a vida das pessoas. 
    Com mais de 5 anos de experiência no desenvolvimento web, construí uma base sólida em tecnologias frontend e backend.
    
    Acredito no poder do código limpo, da arquitetura bem pensada e da melhoria contínua. Quando não estou codificando, você pode me encontrar contribuindo para projetos open-source ou escrevendo artigos sobre desenvolvimento web.`,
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
    'Tailwind CSS',
    'PostgreSQL',
    'Docker',
    'GraphQL',
    'AWS',
    'Jest',
    'Git',
    'Figma',
  ],
  education: [
    {
      institution: 'Universidade Federal de Tecnologia',
      degree: 'Bacharelado em Ciência da Computação',
      period: '2016 - 2020',
    },
    {
      institution: 'Rocketseat',
      degree: 'Ignite - Trilha ReactJS & Node.js',
      period: '2021',
    },
  ],
  experience: [
    {
      company: 'Tech Solutions S.A.',
      role: 'Desenvolvedor Frontend Sênior',
      period: '2022 - Presente',
      description:
        'Liderando o desenvolvimento do design system corporativo e migração de sistemas legados para React e TypeScript.',
    },
    {
      company: 'StartupInnova',
      role: 'Desenvolvedor Full Stack',
      period: '2020 - 2022',
      description: 'Desenvolvimento de APIs REST com Node.js e interfaces interativas com Vue.js.',
    },
  ],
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
}

export const projectsData: Project[] = [
  {
    id: 'repo-1',
    name: 'ecommerce-dashboard',
    description:
      'Um painel administrativo completo para e-commerces construído com React, Tremor e Tailwind CSS. Inclui gráficos de vendas, gestão de produtos e controle de estoque.',
    language: 'TypeScript',
    stars: 342,
    forks: 45,
    updatedAt: '2023-11-15T10:00:00Z',
    html_url: 'https://github.com',
    homepage: 'https://demo-dashboard.com',
    topics: ['react', 'dashboard', 'tailwind', 'typescript'],
    readme: `# E-commerce Dashboard\n\nEste é um painel moderno para gestão de lojas virtuais.\n\n## Funcionalidades\n- Gestão de produtos\n- Análise de vendas\n- Autenticação segura`,
  },
  {
    id: 'repo-2',
    name: 'api-gateway-node',
    description:
      'API Gateway de alta performance feito em Node.js com suporte a rate limiting, balanceamento de carga e cache em memória usando Redis.',
    language: 'JavaScript',
    stars: 215,
    forks: 89,
    updatedAt: '2023-10-20T14:30:00Z',
    html_url: 'https://github.com',
    topics: ['nodejs', 'api-gateway', 'redis', 'microservices'],
    readme: `# API Gateway\n\nSolução robusta para orquestração de microserviços.\n\n## Como usar\n\`\`\`bash\nnpm install\nnpm run start\n\`\`\``,
  },
  {
    id: 'repo-3',
    name: 'portfolio-template',
    description:
      'Template minimalista para portfólios de desenvolvedores usando Next.js e Framer Motion para animações suaves.',
    language: 'TypeScript',
    stars: 128,
    forks: 34,
    updatedAt: '2023-12-01T09:15:00Z',
    html_url: 'https://github.com',
    homepage: 'https://portfolio-template.demo',
    topics: ['nextjs', 'portfolio', 'framer-motion'],
    readme: `# Portfolio Template\n\nCrie seu portfólio em minutos.`,
  },
  {
    id: 'repo-4',
    name: 'python-data-analyzer',
    description:
      'Ferramenta CLI para análise de grandes conjuntos de dados (CSV/JSON) com geração de relatórios automatizados em PDF.',
    language: 'Python',
    stars: 512,
    forks: 120,
    updatedAt: '2023-11-28T16:45:00Z',
    html_url: 'https://github.com',
    topics: ['python', 'data-science', 'cli', 'pandas'],
    readme: `# Data Analyzer\n\nAnalise milhões de linhas em segundos usando Pandas.`,
  },
  {
    id: 'repo-5',
    name: 'react-native-fitness-app',
    description:
      'Aplicativo mobile para acompanhamento de treinos diários e dietas, com integração a APIs de calorias.',
    language: 'TypeScript',
    stars: 89,
    forks: 12,
    updatedAt: '2023-09-05T11:20:00Z',
    html_url: 'https://github.com',
    topics: ['react-native', 'mobile', 'fitness'],
    readme: `# Fitness App\n\nSeu companheiro de treino.`,
  },
]
