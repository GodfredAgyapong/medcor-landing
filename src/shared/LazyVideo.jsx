import useInView from '../hooks/useInView'

/**
 * A video that fetches nothing until it is close to the viewport.
 *
 * The two clips on this page are several megabytes between them and both sit
 * well below the fold, so loading them eagerly was most of the page weight
 * before anyone had scrolled. `src` is withheld until the element is within
 * 500px of the viewport, at which point the browser starts the download.
 */
export default function LazyVideo({ src, className = '', poster, ...rest }) {
  const [ref, near] = useInView({ rootMargin: '500px 0px' })

  return (
    <video
      ref={ref}
      {...(near ? { src } : {})}
      poster={poster}
      preload={near ? 'auto' : 'none'}
      muted
      playsInline
      className={className}
      {...rest}
    />
  )
}
