import { useEffect, useRef, useState } from 'react'

/**
 * True once the element has entered the viewport, and stays true.
 *
 * Works inside the scaled desktop canvas: IntersectionObserver measures against
 * the visual viewport, so a transformed ancestor is accounted for.
 */
export default function useInView({ rootMargin = '0px 0px -12% 0px', threshold = 0 } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    // No observer (or motion turned down): show everything straight away.
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin, threshold },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin, threshold])

  return [ref, inView]
}
