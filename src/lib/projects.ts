import { Project } from '@/types/project'

export const PROJECTS: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description:
      'A full-featured storefront with server-side cart management, Stripe Checkout, and a custom admin dashboard for inventory and order tracking.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
    image: '/images/projects/ecommerce.webp',
    liveUrl: 'https://demo.example.com/ecommerce',
    githubUrl: 'https://github.com/example/ecommerce-platform',
    featured: true,
  },
  {
    id: 'ai-code-review',
    title: 'AI Code Review Tool',
    description:
      'Automated pull-request analysis powered by the OpenAI API. Surfaces bugs, style issues, and complexity hotspots with inline comments directly on GitHub.',
    tags: ['Python', 'FastAPI', 'OpenAI API', 'React'],
    image: '/images/projects/ai-code-review.webp',
    liveUrl: 'https://demo.example.com/ai-code-review',
    githubUrl: 'https://github.com/example/ai-code-review',
    featured: true,
  },
  {
    id: 'realtime-chat',
    title: 'Real-time Chat App',
    description:
      'Low-latency messaging with presence indicators, typing signals, and persistent history. Redis pub/sub keeps all nodes in sync under load.',
    tags: ['Node.js', 'Socket.io', 'Redis', 'React'],
    image: '/images/projects/realtime-chat.webp',
    liveUrl: 'https://demo.example.com/chat',
    githubUrl: 'https://github.com/example/realtime-chat',
    featured: true,
  },
  {
    id: 'devops-dashboard',
    title: 'DevOps Dashboard',
    description:
      'Unified observability panel that aggregates Kubernetes pod health, deployment history, and Grafana metrics into a single read-only interface for on-call engineers.',
    tags: ['Go', 'Docker', 'Kubernetes', 'Grafana'],
    image: '/images/projects/devops-dashboard.webp',
    githubUrl: 'https://github.com/example/devops-dashboard',
    featured: false,
  },
  {
    id: 'cli-tool',
    title: 'Open Source CLI Tool',
    description:
      'A developer productivity utility written in Rust. Ships as a single binary with zero runtime dependencies and is distributed via GitHub Releases and Homebrew.',
    tags: ['Rust', 'Clap', 'GitHub Actions'],
    image: '/images/projects/cli-tool.webp',
    githubUrl: 'https://github.com/example/cli-tool',
    featured: false,
  },
]
