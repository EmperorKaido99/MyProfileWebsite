'use client'

import { useEffect, useState } from 'react'

export function useScrollSpy(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (sectionIds.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      {
        threshold: 0,
        rootMargin: '-40% 0px -55% 0px',
      }
    )

    const elements = sectionIds.reduce<Element[]>((acc, id) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        acc.push(el)
      }
      return acc
    }, [])

    return () => {
      elements.forEach((el) => observer.unobserve(el))
      observer.disconnect()
    }
  }, [sectionIds])

  return activeId
}
