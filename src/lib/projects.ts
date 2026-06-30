import { Project } from '@/types/project'

export const PROJECTS: Project[] = [
  {
    id: 'equishift-assistant',
    title: 'EquiShift Assistant',
    description:
      'An AI-powered shift scheduling assistant that ensures every team member gets an equal share of shifts each month. Built for businesses that operate 24/7 with rotating rosters — select colleagues, balance workloads, and eliminate scheduling bias automatically.',
    tags: ['TypeScript', 'CSS'],
    image: '/images/projects/equishift.webp',
    liveUrl: 'https://equishift-assistant.netlify.app/',
    githubUrl: 'https://github.com/EmperorKaido99',
    featured: true,
  },
  {
    id: 'crime-spots',
    title: 'CrimeSpot CPT',
    description:
      'Crime awareness dashboard for Cape Town — real-time suburb-level crime intelligence, severity-coded alerts, and heatmap visualisation. Built for safety, not surveillance.',
    tags: ['TypeScript', 'Python', 'PostgreSQL', 'HTML', 'CSS'],
    image: '/images/projects/crime-spots.webp',
    liveUrl: 'https://crimespot-cpt.vercel.app/',
    githubUrl: 'https://github.com/EmperorKaido99',
    featured: true,
  },
  {
    id: 'worldcup-predictor',
    title: 'World Cup 2026 Predictor',
    description:
      'World Cup 2026 match outcome, xG, and penalty predictor. Python ML models served via FastAPI to a Next.js front end. Simulate individual matches or entire group stages across the full 48-team tournament.',
    tags: ['Python', 'FastAPI', 'TypeScript', 'Next.js'],
    image: '/images/projects/worldcup-predictor.webp',
    liveUrl: 'https://worldcup2026-predictor-rouge.vercel.app/',
    githubUrl: 'https://github.com/EmperorKaido99',
    featured: true,
  },
]
