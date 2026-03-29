'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// No SSR — canvas + GSAP require browser APIs
const FrameCanvas = dynamic(() => import('./FrameCanvas'), { ssr: false })

/**
 * Total playable frames per sequence.
 * Files are frame-0001.webp → frame-0142.webp (142 frames).
 */
const FRAME_COUNT = 142

// ─── Animation helpers ───────────────────────────────────────────────────────

/** Spread onto any <motion.*> to get a scroll-triggered fade-up. */
function fadeUp(delay: number, amount = 0.4) {
  return {
    initial: { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  } as const
}

/** Spread onto any <motion.*> to get a scroll-triggered fade-in (no y). */
function fadeIn(delay: number, amount = 0.4) {
  return {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, amount },
    transition: { duration: 0.7, delay, ease: 'easeOut' as const },
  } as const
}

// ─── Shared scroll cue ───────────────────────────────────────────────────────

function ScrollCue() {
  return (
    <motion.div {...fadeIn(1.4)} className="flex flex-col items-center gap-2">
      <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-white/25">
        Scroll
      </span>
      {/* Animated travelling line */}
      <div className="relative w-px h-10 overflow-hidden bg-white/10">
        <motion.div
          className="absolute top-0 left-0 w-full bg-white/45"
          style={{ height: '38%' }}
          animate={{ y: ['0%', '170%', '0%'] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}

// ─── Chapter overlays ────────────────────────────────────────────────────────

/**
 * Chapter 1 — Intro, plays over arcade-open.
 * Uses whileInView so text animates in as the chapter scrolls into view
 * and `reducedMotion` skips animation entirely.
 */
function ArcadeOverlay({ reduced }: { reduced: boolean }) {
  const override = reduced
    ? { initial: { opacity: 1, y: 0 }, whileInView: undefined, viewport: undefined, transition: undefined }
    : {}

  return (
    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-10">
      {/* Greeting */}
      <motion.span
        {...fadeUp(0.2)}
        {...override}
        className="font-sans text-[13px] tracking-[0.44em] uppercase text-white/40 mb-5"
      >
        Hi, I&apos;m
      </motion.span>

      {/* Name — the hero statement */}
      <motion.h1
        {...fadeUp(0.42)}
        {...override}
        className="font-heading font-extrabold leading-[0.92] text-white text-center pointer-events-auto"
        style={{ fontSize: 'clamp(3.2rem, 10vw, 8rem)', letterSpacing: '-0.025em' }}
      >
        MalaKai Mathins
      </motion.h1>

      {/* Title */}
      <motion.p
        {...fadeUp(0.68)}
        {...override}
        className="font-sans font-light text-[14px] tracking-[0.32em] uppercase text-white/45 mt-4 mb-9"
      >
        Full Stack Developer
      </motion.p>

      {/* CTA */}
      <motion.div {...fadeUp(0.88)} {...override} className="mb-10 pointer-events-auto">
        <a
          href="#projects"
          className="
            inline-flex items-center gap-3
            font-sans text-[10px] tracking-[0.24em] uppercase
            text-[#6ee7f7] border border-[#6ee7f7]/25 px-7 py-3
            transition-all duration-300
            hover:border-[#6ee7f7]/65 hover:bg-[#6ee7f7]/[0.06] hover:gap-4
          "
        >
          View Work
          <svg width="13" height="10" viewBox="0 0 13 10" fill="none" aria-hidden="true">
            <path
              d="M0 5h12M8 1l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </motion.div>

      <ScrollCue />
    </div>
  )
}

/** Chapter 2 — Skills hook, plays over robot-open. */
function RobotOverlay({ reduced }: { reduced: boolean }) {
  const override = reduced
    ? { initial: { opacity: 1, y: 0 }, whileInView: undefined, viewport: undefined, transition: undefined }
    : {}

  return (
    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-12">
      <motion.p
        {...fadeUp(0.15)}
        {...override}
        className="font-sans text-[13px] tracking-[0.42em] uppercase text-white/35 mb-4"
      >
        Engineered with precision
      </motion.p>

      <motion.h2
        {...fadeUp(0.35)}
        {...override}
        className="font-heading font-bold leading-[1.02] text-white text-center px-6 max-w-2xl"
        style={{ fontSize: 'clamp(1.9rem, 5.2vw, 4rem)', letterSpacing: '-0.02em' }}
      >
        Systems that think,
        <br />
        products that last.
      </motion.h2>

      <motion.p
        {...fadeIn(0.6)}
        {...override}
        className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#6ee7f7]/55 mt-5 mb-10"
      >
        React · Next.js · Node · TypeScript · Postgres
      </motion.p>

      <ScrollCue />
    </div>
  )
}

/** Chapter 3 — Philosophy, plays over helmet-open. */
function HelmetOverlay({ reduced }: { reduced: boolean }) {
  const override = reduced
    ? { initial: { opacity: 1, y: 0 }, whileInView: undefined, viewport: undefined, transition: undefined }
    : {}

  return (
    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-12">
      <motion.p
        {...fadeUp(0.15)}
        {...override}
        className="font-sans text-[13px] tracking-[0.42em] uppercase text-white/35 mb-4"
      >
        Driven by curiosity
      </motion.p>

      <motion.h2
        {...fadeUp(0.35)}
        {...override}
        className="font-heading font-bold leading-[1.02] text-white text-center px-6 max-w-xl"
        style={{ fontSize: 'clamp(1.9rem, 5.2vw, 4rem)', letterSpacing: '-0.02em' }}
      >
        Thinking beyond
        <br />
        the interface.
      </motion.h2>

      <motion.p
        {...fadeUp(0.52)}
        {...override}
        className="font-sans font-light text-2xl text-white/60 text-center px-6 max-w-xl mt-4"
      >
        Where code meets defense.
      </motion.p>

      <motion.div
        {...fadeIn(0.72)}
        {...override}
        className="mt-7 mb-10 pointer-events-auto"
      >
        <a
          href="#about"
          className="
            font-sans text-[10px] tracking-[0.28em] uppercase
            text-white/40 underline underline-offset-4 decoration-white/15
            hover:text-white/75 hover:decoration-white/45
            transition-all duration-300
          "
        >
          About me →
        </a>
      </motion.div>

      <ScrollCue />
    </div>
  )
}

// ─── Main export ─────────────────────────────────────────────────────────────

/**
 * Hero section — three scroll-driven chapters.
 *
 * Sequence decisions:
 *   1. arcade-open  — the intro reveal. Plays first as the user lands.
 *   2. robot-open   — skills hook. Follows naturally as a second "act".
 *   3. helmet-open  — philosophy/about bridge. Transitions into the rest of the site.
 *
 * Each chapter is fully independent (separate GSAP ScrollTrigger, separate frame cache).
 * Transitions are natural: the sticky canvas for one chapter exits the viewport and
 * the next chapter's canvas takes over — no crossfade needed, the scroll continuity
 * makes it feel seamless.
 */
export default function HeroSection() {
  const reduced = useReducedMotion()

  return (
    <>
      {/* ── Chapter 1: Arcade — the intro ─────────────────── */}
      <FrameCanvas sequence="arcade-open" frameCount={FRAME_COUNT} scrollHeight="450vh">
        <ArcadeOverlay reduced={reduced} />
      </FrameCanvas>

      {/* ── Chapter 2: Robot — skills hook ────────────────── */}
      <FrameCanvas sequence="robot-open" frameCount={FRAME_COUNT} scrollHeight="400vh">
        <RobotOverlay reduced={reduced} />
      </FrameCanvas>

      {/* ── Chapter 3: Helmet — philosophy bridge ──────────── */}
      <FrameCanvas sequence="helmet-open" frameCount={FRAME_COUNT} scrollHeight="400vh">
        <HelmetOverlay reduced={reduced} />
      </FrameCanvas>
    </>
  )
}
