'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Project } from '@/types/project'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface ProjectCardProps {
  project: Project
  index: number
}

// Maps the first tag to a gradient + accent colour for the fallback placeholder
// and the top-border accent line.
const TAG_COLOURS: Record<string, { gradient: string; accent: string }> = {
  'Next.js': {
    gradient: 'from-indigo-900/60 to-indigo-950/80',
    accent: '#6366f1',
  },
  Python: {
    gradient: 'from-emerald-900/60 to-emerald-950/80',
    accent: '#10b981',
  },
  'Node.js': {
    gradient: 'from-green-900/60 to-green-950/80',
    accent: '#22c55e',
  },
  Go: {
    gradient: 'from-cyan-900/60 to-cyan-950/80',
    accent: '#06b6d4',
  },
  Rust: {
    gradient: 'from-orange-900/60 to-orange-950/80',
    accent: '#f97316',
  },
}

const DEFAULT_COLOUR = { gradient: 'from-slate-800/60 to-slate-900/80', accent: '#94a3b8' }

function getTagColour(tags: string[]) {
  const first = tags[0] ?? ''
  return TAG_COLOURS[first] ?? DEFAULT_COLOUR
}

// ─── Inline SVG icons ─────────────────────────────────────────────────────────

function GitHubIcon() {
  return (
    <svg
      width="16"
      height="16"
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
      width="14"
      height="14"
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

// ─── Component ────────────────────────────────────────────────────────────────

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false)
  const reduced = useReducedMotion()
  const { gradient, accent } = getTagColour(project.tags)

  const visibleTags = project.tags.slice(0, 3)
  const extraCount = project.tags.length - 3

  // Motion values — skip transforms entirely when reduced motion is requested
  const cardMotion = reduced
    ? {}
    : {
        whileHover: { y: -6, borderColor: 'rgba(255,255,255,0.20)' },
        transition: { duration: 0.3, ease: 'easeOut' as const },
      }

  const imageMotion = reduced
    ? {}
    : {
        whileHover: { scale: 1.05 },
        transition: { duration: 0.4, ease: 'easeOut' as const },
      }

  return (
    <motion.article
      {...cardMotion}
      className="group relative flex flex-col bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden"
      style={{ '--accent': accent } as React.CSSProperties}
    >
      {/* Top accent line — revealed on hover via opacity */}
      <span
        className="absolute top-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        aria-hidden="true"
      />

      {/* Image area */}
      <div className="relative h-48 overflow-hidden bg-black">
        <motion.div className="relative w-full h-full" {...imageMotion}>
          {imgError ? (
            // Gradient placeholder when image is missing or fails to load
            <div
              className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}
            >
              <span
                className="font-heading font-bold text-4xl opacity-20 select-none"
                style={{ color: accent }}
              >
                {project.title.charAt(0)}
              </span>
            </div>
          ) : (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              onError={() => setImgError(true)}
            />
          )}
        </motion.div>

        {/* Gradient overlay on top of image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-heading font-semibold text-lg text-white leading-tight">
          {project.title}
        </h3>

        <p className="font-sans text-sm text-white/60 mt-1 leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="font-sans bg-white/10 text-white/70 text-xs px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="font-sans bg-white/10 text-white/50 text-xs px-2 py-0.5 rounded-full">
              +{extraCount}
            </span>
          )}
        </div>

        {/* Footer links */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/[0.06]">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded"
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
              className="ml-auto flex items-center gap-1.5 font-sans text-xs text-white/40 hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded"
              aria-label={`Open ${project.title} live demo`}
            >
              Live demo
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
