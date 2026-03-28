'use client'

import { useEffect, useState } from 'react'

export function useWebGLDetect(): boolean {
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('webgl2')
      setSupported(!!ctx)
    } catch {
      setSupported(false)
    }
  }, [])

  return supported
}
