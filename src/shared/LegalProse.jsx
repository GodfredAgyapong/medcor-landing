import { Fragment } from 'react'

/**
 * Renders the `**emphasis**` runs the legal copy carries: the design sets
 * those words in the darker ink colour at the same weight. An address is
 * turned into a real mailto link, which is the only thing on these pages
 * anyone needs to act on.
 */
export function Rich({ text }) {
  return (
    <>
      {text.split('**').map((part, index) => {
        if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>
        if (part.includes('@')) {
          return (
            <a
              key={index}
              href={`mailto:${part}`}
              className="text-ink-500 underline-offset-2 hover:underline"
            >
              {part}
            </a>
          )
        }
        return (
          <span key={index} className="text-ink-500">
            {part}
          </span>
        )
      })}
    </>
  )
}

/**
 * One block of legal prose at a given type scale.
 *
 * Sizes arrive as numbers rather than classes because they differ between the
 * desktop and mobile designs and, for leading, between the three documents.
 */
export default function LegalProse({ blocks, scale, bulletGap = 0, className = '' }) {
  const body = { fontSize: scale.body, lineHeight: `${scale.bodyLeading}px` }

  return (
    <div className={`text-grey-900 ${className}`.trim()}>
      {blocks.map((block, index) => {
        if (block.gap) {
          return (
            <div
              key={index}
              aria-hidden="true"
              className="mb-4 last:mb-0"
              style={{ height: scale.spacer }}
            />
          )
        }

        if (block.h) {
          return (
            <h2
              key={index}
              className="mb-4 font-medium text-ink-500 last:mb-0"
              style={{ fontSize: scale.heading, lineHeight: `${scale.headingLeading}px` }}
            >
              {block.h}
            </h2>
          )
        }

        if (block.ul) {
          return (
            <ul
              key={index}
              className="mb-4 list-disc last:mb-0"
              style={{ ...body, paddingInlineStart: scale.body * 1.5 }}
            >
              {block.ul.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  style={{ marginBottom: itemIndex === block.ul.length - 1 ? 0 : bulletGap }}
                >
                  <Rich text={item} />
                </li>
              ))}
            </ul>
          )
        }

        return (
          <p key={index} className="mb-4 last:mb-0" style={body}>
            <Rich text={block.p} />
          </p>
        )
      })}
    </div>
  )
}
