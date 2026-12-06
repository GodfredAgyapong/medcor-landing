import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useDesktopScale, { DESKTOP_WIDTH, DESKTOP_HEIGHT } from './hooks/useDesktopScale'
import DesktopPage from './desktop/DesktopPage'
import LegalPage from './desktop/LegalPage'
import MobilePage from './mobile/MobilePage'
import MobileLegalPage from './mobile/MobileLegalPage'
import BookingPage from './desktop/BookingPage'
import MobileBookingPage from './mobile/MobileBookingPage'
import { useRoutePath } from './router'
import { findLegalDoc } from './data/legal'
import { LINKS } from './data/links'

export default function App() {
  const { isDesktop, scale } = useDesktopScale()
  const path = useRoutePath()
  const doc = findLegalDoc(path)
  const isBooking = path === LINKS.booking
  const canvasRef = useRef(null)
  // Measured rather than assumed: a hard-coded height silently leaves dead
  // space at the bottom of the page the moment any section changes size.
  // DESKTOP_HEIGHT is only the starting guess, used for the first paint.
  const [canvasHeight, setCanvasHeight] = useState(DESKTOP_HEIGHT)

  // Each legal page gets its own tab title, so a shared /privacy link does
  // not read as the landing page.
  useEffect(() => {
    if (doc) document.title = `${doc.title} — Medcor`
    else if (isBooking) document.title = 'Request a booking — Medcor'
    else document.title = 'Medcor — Every kind of care, in one place'
  }, [doc, isBooking])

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
    // Re-measures on every route change, since each page is a different height.
  }, [isDesktop, path])

  if (!isDesktop) {
    if (doc) return <MobileLegalPage doc={doc} />
    if (isBooking) return <MobileBookingPage />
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
          {doc ? <LegalPage doc={doc} /> : isBooking ? <BookingPage /> : <DesktopPage />}
        </div>
      </div>
    </div>
  )
}
