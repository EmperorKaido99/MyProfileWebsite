import { PROJECTS } from '@/lib/projects'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectCardCompact } from '@/components/projects/ProjectCardCompact'
import { FadeInWhenVisible } from '@/components/projects/FadeInWhenVisible'

// Server component — no 'use client'

function GitHubArrowIcon() {
  return (
    <svg
      width="12"
      height="10"
      viewBox="0 0 12 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 5h11M7 1l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured)
  const others = PROJECTS.filter((p) => !p.featured)

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 md:py-32 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">

        {/* Section header */}
        <FadeInWhenVisible delay={0}>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-white/40">
            Selected Work
          </p>
          <h2
            id="projects-heading"
            className="font-heading text-4xl md:text-5xl font-bold text-white mt-2"
          >
            Projects
          </h2>
          <p className="font-sans text-white/50 mt-3 max-w-lg leading-relaxed">
            A curated selection of things I have shipped — from consumer products to
            open-source tooling.
          </p>
        </FadeInWhenVisible>

        {/* Featured grid — 3-up on large screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {featured.map((project, i) => (
            <FadeInWhenVisible key={project.id} delay={i * 0.1}>
              <ProjectCard project={project} index={i} />
            </FadeInWhenVisible>
          ))}
        </div>

        {/* Other projects — compact horizontal cards */}
        {others.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {others.map((project, i) => (
              <FadeInWhenVisible key={project.id} delay={featured.length * 0.1 + i * 0.1}>
                <ProjectCardCompact project={project} index={featured.length + i} />
              </FadeInWhenVisible>
            ))}
          </div>
        )}

        {/* Footer link */}
        <FadeInWhenVisible delay={(featured.length + others.length) * 0.1}>
          <div className="mt-12 flex justify-center">
            <a
              href="https://github.com/EmperorKaido99"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                font-sans text-xs tracking-[0.18em] uppercase
                text-white/30 hover:text-white/70
                transition-colors duration-300
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded
              "
              aria-label="View all projects on GitHub"
            >
              View all on GitHub
              <GitHubArrowIcon />
            </a>
          </div>
        </FadeInWhenVisible>

      </div>
    </section>
  )
}
