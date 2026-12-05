import { createContext, useContext, useEffect, useState } from 'react'

/**
 * A ~60-line router, in place of a library.
 *
 * The site is one landing page plus three legal pages, so the whole job is:
 * know the current path, swap the page when it changes, and keep in-page
 * anchors working. react-router would add ~10KB gzip for that.
 *
 * Links are intercepted with one delegated listener rather than a <Link>
 * component, so every plain <a> already in the markup keeps working — and
 * still behaves like a real link for middle-click, cmd-click and "open in
 * new tab", which are all left alone below.
 */

const RouteContext = createContext({ path: '/', hash: '' })

const current = () => ({
  path: window.location.pathname,
  hash: window.location.hash,
})

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(current)

  useEffect(() => {
    const sync = () => setRoute(current())

    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const anchor = event.target.closest?.('a[href]')
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return

      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return
      // Same page: let the browser handle the hash, so #waitlist still scrolls.
      if (url.pathname === window.location.pathname) return

      event.preventDefault()
      window.history.pushState({}, '', url.pathname + url.search + url.hash)
      setRoute({ path: url.pathname, hash: url.hash })
    }

    window.addEventListener('popstate', sync)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', sync)
      document.removeEventListener('click', onClick)
    }
  }, [])

  // Land where the link pointed: the anchor if it named one, else the top.
  // Waits a frame so the incoming page has been laid out first.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = route.hash && route.hash.length > 1
        ? document.querySelector(route.hash)
        : null
      if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [route])

  return <RouteContext.Provider value={route}>{children}</RouteContext.Provider>
}

/** The current pathname, e.g. "/" or "/privacy". */
export const useRoutePath = () => useContext(RouteContext).path
