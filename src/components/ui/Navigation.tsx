'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface NavLink {
  label: string
  href: string
}

const NAV_LINKS: NavLink[] = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const SECTION_IDS = NAV_LINKS.map((link) => link.href.replace('#', ''))

function scrollToSection(id: string): void {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useScrollSpy(SECTION_IDS)
  const reducedMotion = useReducedMotion()

  const menuRef = useRef<HTMLDivElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  // Track scroll depth for frosted-glass transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        hamburgerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  // Focus trap inside mobile menu
  useEffect(() => {
    if (!menuOpen || !menuRef.current) return

    const focusable = menuRef.current.querySelectorAll<HTMLElement>(
      'a[href], button, [tabindex]:not([tabindex="-1"])'
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    first?.focus()
    document.addEventListener('keydown', trap)
    return () => document.removeEventListener('keydown', trap)
  }, [menuOpen])

  const handleNavClick = (id: string) => {
    setMenuOpen(false)
    // Defer scroll so the menu close animation can start first
    setTimeout(() => scrollToSection(id), reducedMotion ? 0 : 50)
  }

  const menuVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.25, ease: 'easeOut' as const } },
    exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' as const } },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
        delay: i * 0.07,
      },
    }),
    exit: { opacity: 0, y: 16, transition: { duration: 0.15 } },
  }

  const reducedItemVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.15 } },
    exit: { opacity: 0, transition: { duration: 0.1 } },
  }

  return (
    <>
      <header
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'backdrop-blur-md bg-black/80 border-b border-white/10'
            : 'bg-transparent',
        ].join(' ')}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8 lg:px-16"
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('hero')
            }}
            className="font-syne font-bold text-xl text-white tracking-tight hover:opacity-80 transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-sm"
            aria-label="Back to top"
          >
            YN
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '')
              const isActive = activeId === id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(id)
                    }}
                    className={[
                      'relative font-dm-sans text-sm tracking-wide transition-colors duration-300',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-sm',
                      'group pb-1',
                      isActive
                        ? 'text-white'
                        : 'text-white/50 hover:text-white',
                    ].join(' ')}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                    {/* Active indicator dot */}
                    <span
                      className={[
                        'absolute -bottom-1 left-1/2 -translate-x-1/2 block h-[3px] w-[3px] rounded-full bg-white transition-all duration-300',
                        isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0',
                      ].join(' ')}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Hamburger — mobile only */}
          <button
            ref={hamburgerRef}
            type="button"
            className="flex md:hidden flex-col items-center justify-center w-10 h-10 gap-[5px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span
              className={[
                'block h-[2px] w-5 bg-white origin-center transition-all duration-300',
                menuOpen ? 'translate-y-[7px] rotate-45' : '',
              ].join(' ')}
              aria-hidden="true"
            />
            <span
              className={[
                'block h-[2px] w-5 bg-white transition-all duration-300',
                menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100',
              ].join(' ')}
              aria-hidden="true"
            />
            <span
              className={[
                'block h-[2px] w-5 bg-white origin-center transition-all duration-300',
                menuOpen ? '-translate-y-[7px] -rotate-45' : '',
              ].join(' ')}
              aria-hidden="true"
            />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 bg-black flex flex-col items-center justify-center gap-8 z-40 md:hidden"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Close button inside menu for accessibility */}
            <button
              type="button"
              className="absolute top-5 right-4 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
              onClick={() => {
                setMenuOpen(false)
                hamburgerRef.current?.focus()
              }}
              aria-label="Close menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 2L18 18M18 2L2 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <nav aria-label="Mobile navigation">
              <ul
                className="flex flex-col items-center gap-8"
                role="list"
              >
                {NAV_LINKS.map((link, i) => {
                  const id = link.href.replace('#', '')
                  const isActive = activeId === id
                  return (
                    <motion.li
                      key={link.href}
                      custom={i}
                      variants={reducedMotion ? reducedItemVariants : itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          handleNavClick(id)
                        }}
                        className={[
                          'font-syne text-3xl font-semibold tracking-tight transition-colors duration-300',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-sm',
                          isActive ? 'text-white' : 'text-white/40 hover:text-white',
                        ].join(' ')}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>

            {/* Subtle index numbers as decorative background text */}
            <div
              className="absolute bottom-10 left-0 right-0 flex justify-center"
              aria-hidden="true"
            >
              <p className="font-dm-sans text-xs text-white/20 tracking-widest uppercase">
                Navigation
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
