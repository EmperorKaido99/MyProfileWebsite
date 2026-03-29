'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { preloadSequence } from '@/animations/frameLoader'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export interface FrameCanvasProps {
  /** Name of the folder inside public/frames/, e.g. "arcade-open" */
  sequence: string
  /** Total number of frames in the sequence */
  frameCount: number
  /**
   * Total height of the scroll container.
   * The sticky canvas occupies 100vh; the remaining height is pure scroll travel.
   * e.g. "400vh" → 300vh of scroll while animation plays.
   */
  scrollHeight?: string
  /** Optional overlay rendered on top of the canvas */
  children?: React.ReactNode
}

export default function FrameCanvas({
  sequence,
  frameCount,
  scrollHeight = '400vh',
  children,
}: FrameCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<HTMLImageElement[]>([])
  const currentFrameRef = useRef(0)
  const [ready, setReady] = useState(false)
  const reducedMotion = useReducedMotion()

  // ------------------------------------------------------------------
  // Canvas renderer — cover-fits the image into the viewport canvas
  // ------------------------------------------------------------------
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Find nearest loaded frame if this one isn't ready yet
    let img = framesRef.current[index]
    if (!img) {
      for (let i = index - 1; i >= 0; i--) {
        if (framesRef.current[i]) { img = framesRef.current[i]; break }
      }
    }
    if (!img) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width, height } = canvas
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight)
    const x = (width - img.naturalWidth * scale) / 2
    const y = (height - img.naturalHeight * scale) / 2

    ctx.clearRect(0, 0, width, height)
    ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale)
  }, [])

  // ------------------------------------------------------------------
  // Resize handler — keeps canvas pixel dimensions in sync with viewport
  // ------------------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      drawFrame(currentFrameRef.current)
    }

    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [drawFrame])

  // ------------------------------------------------------------------
  // Frame preloading
  // ------------------------------------------------------------------
  useEffect(() => {
    const isMobile = window.innerWidth < 768
    preloadSequence(sequence, frameCount, isMobile).then((frames) => {
      framesRef.current = frames
      drawFrame(0)
      setReady(true)
    })
  }, [sequence, frameCount, drawFrame])

  // ------------------------------------------------------------------
  // GSAP ScrollTrigger scrub
  // ------------------------------------------------------------------
  useEffect(() => {
    if (!ready || !containerRef.current) return

    const isMobile = window.innerWidth < 768
    const totalFrames = isMobile ? Math.ceil(frameCount / 2) : frameCount

    // If user prefers reduced motion, just show the last frame statically
    if (reducedMotion) {
      drawFrame(totalFrames - 1)
      return
    }

    const obj = { frame: 0 }

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        frame: totalFrames - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        },
        onUpdate() {
          const i = Math.round(obj.frame)
          if (i !== currentFrameRef.current) {
            currentFrameRef.current = i
            drawFrame(i)
          }
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [ready, reducedMotion, frameCount, drawFrame])

  return (
    <section
      ref={containerRef}
      style={{ height: scrollHeight }}
      className="relative"
      aria-label={`${sequence} scroll animation`}
    >
      {/* Sticky viewport — stays pinned while the container scrolls past */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <canvas
          ref={canvasRef}
          className="absolute inset-0"
          aria-hidden="true"
        />

        {/* Spinner shown until first 10 frames are loaded */}
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border border-white/20 border-t-white/80 animate-spin" />
          </div>
        )}

        {/* Readability gradient — darkens the bottom third so text pops */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.18) 40%, transparent 70%)',
          }}
        />

        {/* Overlay content (text, UI) */}
        {ready && children && (
          <div className="absolute inset-0 pointer-events-none select-none">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
