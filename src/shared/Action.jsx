import { isExternal } from '../data/links'

const FOCUS =
  'cursor-pointer transition-[opacity,background-color,color,transform] duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ' +
  'active:scale-[0.98]'

/**
 * One control for every call to action.
 *
 * Renders an <a> when it navigates and a <button> when it only does something
 * on the page, so middle-click and "open in new tab" work where they should.
 * `className` carries the exact layout classes from the design, untouched.
 */
export default function Action({
  href,
  onClick,
  className = '',
  children,
  label,
  type = 'button',
  disabled = false,
  ...rest
}) {
  const classes = `${className} ${FOCUS}`.trim()

  if (href) {
    const external = isExternal(href)
    return (
      <a
        href={href}
        aria-label={label}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  )
}
