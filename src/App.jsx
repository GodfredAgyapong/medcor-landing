import { useLayoutEffect, useRef, useState } from 'react'
import useDesktopScale, { DESKTOP_WIDTH, DESKTOP_HEIGHT } from './hooks/useDesktopScale'
import DesktopPage from './desktop/DesktopPage'
import MobilePage from './mobile/MobilePage'

export default function App() {
  const { isDesktop, scale } = useDesktopScale()
  const canvasRef = useRef(null)
  // Measured rather than assumed: a hard-coded height silently leaves dead
  // space at the bottom of the page the moment any section changes size.
  // DESKTOP_HEIGHT is only the starting guess, used for the first paint.
  const [canvasHeight, setCanvasHeight] = useState(DESKTOP_HEIGHT)

  useLayoutEffect(() => {
    const node = canvasRef.current
    if (!isDesktop || !node) return undefined

    // offsetHeight is the layout height, before the scale transform.
    const measure = () => setCanvasHeight(node.offsetHeight || DESKTOP_HEIGHT)
    measure()

    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [isDesktop])

  if (!isDesktop) {
    return <MobilePage />
  }

  // The desktop design is a fixed 1440px canvas. Rather than reflowing it for
  // narrower windows, render it at its true size and scale it down to fit, so
  // it always matches the design and never clips. The outer element reserves
  // the scaled height so the page scrolls correctly.
  return (
    <div className="w-full overflow-x-hidden">
      <div style={{ height: canvasHeight * scale }}>
        <div
          ref={canvasRef}
          className="relative origin-top-left"
          style={{ width: DESKTOP_WIDTH, transform: `scale(${scale})` }}
        >
          <DesktopPage />
        </div>
      </div>
    </div>
  )
}
