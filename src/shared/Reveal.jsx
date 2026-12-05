import { Children, cloneElement, isValidElement } from 'react'
import useInView from '../hooks/useInView'

/**
 * Fades its direct children up as the block scrolls into view, staggered.
 *
 * Only opacity and transform move, so nothing reflows and the measured section
 * heights stay exactly as designed. Under `prefers-reduced-motion` the CSS
 * leaves everything visible and this becomes a plain wrapper.
 */
export default function Reveal({
  children,
  className = '',
  stagger = 60,
  as: Tag = 'div',
  ...rest
}) {
  const [ref, inView] = useInView()

  return (
    <Tag ref={ref} className={className} {...rest}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child
        return cloneElement(child, {
          'data-reveal': '',
          'data-visible': inView ? 'true' : 'false',
          style: {
            ...(child.props.style || {}),
            transitionDelay: `${index * stagger}ms`,
          },
        })
      })}
    </Tag>
  )
}
