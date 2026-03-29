'use client'

import { motion } from 'framer-motion'
import { Project } from '@/types/project'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface ProjectCardCompactProps {
  project: Project
  index: number
}

const TAG_ACCENT: Record<string, string> = {
  'Next.js': '#6366f1',
  Python: '#10b981',
  'Node.js': '#22c55e',
  Go: '#06b6d4',
  Rust: '#f97316',
}

const DEFAULT_ACCENT = '#94a3b8'

function getAccent(tags: string[]) {
  return TAG_ACCENT[tags[0] ?? ''] ?? DEFAULT_ACCENT
}

function GitHubIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.031 1.531 1.031.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.338 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.744 0 .268.18.58.688.481C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z" />
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export function ProjectCardCompact({ project, index }: ProjectCardCompactProps) {
  const reduced = useReducedMotion()
  const accent = getAccent(project.tags)

  const visibleTags = project.tags.slice(0, 3)
  const extraCount = project.tags.length - 3

  const cardMotion = reduced
    ? {}
    : {
        whileHover: { x: 4, borderColor: 'rgba(255,255,255,0.15)' },
        transition: { duration: 0.25, ease: 'easeOut' as const },
      }

  return (
    <motion.article
      {...cardMotion}
      className="flex gap-4 bg-white/[0.02] border border-white/10 rounded-xl p-5 overflow-hidden"
    >
      {/* Coloured left accent bar */}
      <div
        className="flex-shrink-0 w-0.5 rounded-full self-stretch"
        style={{ background: accent }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading font-semibold text-base text-white leading-tight">
            {project.title}
          </h3>

          {/* Inline link icons */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/30 hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <GitHubIcon />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/30 hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded"
                aria-label={`Open ${project.title} live demo`}
              >
                <ExternalLinkIcon />
              </a>
            )}
          </div>
        </div>

        <p className="font-sans text-sm text-white/50 mt-1.5 leading-relaxed line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="font-sans bg-white/10 text-white/60 text-xs px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="font-sans bg-white/10 text-white/40 text-xs px-2 py-0.5 rounded-full">
              +{extraCount}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
