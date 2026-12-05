import useDesktopScale, { DESKTOP_WIDTH, DESKTOP_HEIGHT } from './hooks/useDesktopScale'
import DesktopPage from './desktop/DesktopPage'
import MobilePage from './mobile/MobilePage'

export default function App() {
  const { isDesktop, scale } = useDesktopScale()

  if (!isDesktop) {
    return <MobilePage />
  }

  // The desktop design is a fixed 1440px canvas. Rather than reflowing it for
  // narrower windows, render it at its true size and scale it down to fit, so
  // it always matches the design and never clips. The outer element reserves
  // the scaled height so the page scrolls correctly.
  return (
    <div className="w-full overflow-x-hidden">
      <div style={{ height: DESKTOP_HEIGHT * scale }}>
        <div
          className="relative origin-top-left"
          style={{ width: DESKTOP_WIDTH, transform: `scale(${scale})` }}
        >
          <DesktopPage />
        </div>
      </div>
    </div>
  )
}
