import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Plays a video while its section is on screen and pauses it when it is not.
 *
 * Replaces the earlier scroll-scrubbed behaviour, which left the clip looking
 * frozen whenever the reader stopped scrolling. Pausing off-screen keeps it
 * off the CPU (and off a laptop battery) for the rest of the page.
 *
 * Nothing downloads until the section is within 500px of the viewport: these
 * clips are megabytes and sit well below the fold.
 *
 * Under reduced motion the video is loaded but left paused on its first frame,
 * so the section still shows an image rather than an empty box.
 */
export default function useInViewVideo({ rootMargin = '500px 0px', threshold = 0.15 } = {}) {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  // Hold the download back until the section is close.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [rootMargin])

  // Play while visible, pause while not.
  //
  // Two races to survive. The source is attached only once the section is
  // near, so an observer created on mount would call play() on an empty
  // element; and even with a source, play() rejects if it is called before any
  // data has arrived. So the observer records whether playback is wanted, and
  // both it and the media events act on that, which means a rejected attempt
  // is retried rather than swallowed.
  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video || !shouldLoad) return undefined
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return undefined

    let wantsPlay = false

    const tryPlay = () => {
      if (!wantsPlay || !video.paused) return
      const attempt = video.play?.()
      if (attempt?.catch) attempt.catch(() => {}) // a later canplay will retry
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          wantsPlay = entry.isIntersecting
          if (wantsPlay) tryPlay()
          else video.pause?.()
        })
      },
      { threshold },
    )

    video.addEventListener('canplay', tryPlay)
    video.addEventListener('loadeddata', tryPlay)
    observer.observe(section)

    return () => {
      observer.disconnect()
      video.removeEventListener('canplay', tryPlay)
      video.removeEventListener('loadeddata', tryPlay)
      video.pause?.()
    }
  }, [threshold, shouldLoad])

  return [sectionRef, videoRef, shouldLoad]
}
