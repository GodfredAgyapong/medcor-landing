import { useEffect, useState } from 'react'

export const DESKTOP_BREAKPOINT = 1024
export const DESKTOP_WIDTH = 1440
export const DESKTOP_HEIGHT = 8127

const read = () => {
  if (typeof document === 'undefined') {
    return { isDesktop: true, scale: 1 }
  }
  // clientWidth excludes the scrollbar, so the scaled canvas never overflows.
  const width = document.documentElement.clientWidth
  return {
    isDesktop: width >= DESKTOP_BREAKPOINT,
    scale: Math.min(1, width / DESKTOP_WIDTH),
  }
}

/**
 * Picks between the mobile and desktop layouts, and works out how far the
 * 1440px desktop canvas has to shrink to fit the window.
 *
 * Below 1024px the mobile layout renders instead, so the desktop tree never
 * mounts and its images are never fetched.
 */
export default function useDesktopScale() {
  const [state, setState] = useState(read)

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setState((prev) => {
          const next = read()
          return prev.isDesktop === next.isDesktop && prev.scale === next.scale ? prev : next
        })
      })
    }

    update()
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', update)
      window.removeEventListener('orientationchange', update)
    }
  }, [])

  return state
}
