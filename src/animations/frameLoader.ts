const frameCache = new Map<string, HTMLImageElement[]>()

export function getFramePath(sequence: string, frameNumber: number): string {
  return `/frames/${sequence}/frame-${String(frameNumber).padStart(4, '0')}.webp`
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Failed to load: ${src}`))
    img.src = src
  })
}

/**
 * Preloads a frame sequence progressively.
 * First 10 frames load eagerly (awaited), the rest load on idle.
 * Mobile devices load every other frame to reduce memory usage.
 * Returns the frames array immediately — entries fill in as loading completes.
 */
export async function preloadSequence(
  sequence: string,
  totalFrames: number,
  mobile = false
): Promise<HTMLImageElement[]> {
  const cacheKey = `${sequence}:${mobile ? 'mobile' : 'desktop'}`
  if (frameCache.has(cacheKey)) return frameCache.get(cacheKey)!

  const step = mobile ? 2 : 1
  const frameNumbers: number[] = []
  for (let i = 1; i <= totalFrames; i += step) {
    frameNumbers.push(i)
  }

  const frames: HTMLImageElement[] = new Array(frameNumbers.length)
  frameCache.set(cacheKey, frames)

  const loadOne = async (frameNumber: number, index: number): Promise<void> => {
    try {
      frames[index] = await loadImage(getFramePath(sequence, frameNumber))
    } catch {
      // Leave slot empty — renderer will skip missing frames
    }
  }

  // Load first 10 eagerly so the canvas has something to show immediately
  const eagerCount = Math.min(10, frameNumbers.length)
  await Promise.all(
    frameNumbers.slice(0, eagerCount).map((n, i) => loadOne(n, i))
  )

  // Load the remainder on idle so it doesn't block the main thread
  const loadRest = () => {
    frameNumbers.slice(eagerCount).forEach((n, i) => loadOne(n, i + eagerCount))
  }

  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    window.requestIdleCallback(loadRest)
  } else {
    setTimeout(loadRest, 0)
  }

  return frames
}

/** Clears the frame cache (useful for testing or memory pressure). */
export function clearFrameCache(): void {
  frameCache.clear()
}
