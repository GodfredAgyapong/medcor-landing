import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Ties a video's playhead to how far its section has travelled through the
 * viewport, instead of letting it autoplay.
 *
 * Returns refs for the section and the video. Under reduced motion — or if the
 * metadata never arrives — the video is left to autoplay and loop as before,
 * so the section is never left showing a frozen first frame.
 */
export default function useScrubbedVideo() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  // Hold the download back until the section is within 500px of the viewport.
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
      { rootMargin: '500px 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return undefined

    if (prefersReducedMotion()) {
      video.loop = true
      video.play?.().catch(() => {})
      return undefined
    }

    let frame = 0
    let duration = 0

    const onLoaded = () => {
      duration = video.duration
      if (Number.isFinite(duration) && duration > 0) {
        video.pause()
        update()
      }
    }

    const apply = () => {
      frame = 0
      if (!Number.isFinite(duration) || duration <= 0) return

      const rect = section.getBoundingClientRect()
      const viewport = window.innerHeight || document.documentElement.clientHeight
      // 0 when the section's top reaches the bottom of the viewport,
      // 1 when its bottom reaches the top.
      const travelled = viewport - rect.top
      const total = viewport + rect.height
      const progress = Math.min(1, Math.max(0, travelled / total))

      const time = progress * duration
      if (Math.abs(video.currentTime - time) > 0.02) {
        video.currentTime = time
      }
    }

    const update = () => {
      if (frame) return
      frame = requestAnimationFrame(apply)
    }

    video.pause()
    if (video.readyState >= 1) onLoaded()
    else video.addEventListener('loadedmetadata', onLoaded)

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      cancelAnimationFrame(frame)
      video.removeEventListener('loadedmetadata', onLoaded)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return [sectionRef, videoRef, shouldLoad]
}
