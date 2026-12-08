import { useId, useState } from 'react'
import chevronDown from '../assets/icons/chevron-down.svg'
import checkBadge from '../assets/icons/check-badge.webp'

/**
 * The package on a phone: a 189px summary rather than the full desktop card.
 *
 * The file draws it closed, with a "What's included" row and a caret. What
 * that row opens is not drawn, so it shows the description and the benefits
 * at the card's own secondary size.
 */
export default function PackageCardMobile({
  pkg,
  actionLabel = 'Change Package',
  onAction,
  className = '',
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <article
      className={`flex flex-col gap-3 overflow-hidden rounded-[16px] bg-brand-50 p-3 ${className}`.trim()}
    >
      {pkg.badge ? (
        <div className="flex w-full items-start justify-between text-[13px] leading-5 font-medium whitespace-nowrap">
          <span className="text-brand-900">{pkg.badge}</span>
          <span className="text-grey-900">{pkg.note}</span>
        </div>
      ) : null}

      <div className="flex w-full flex-col gap-2 rounded-[12px] bg-white p-4">
        <h2 className="w-full text-[16px] leading-6 font-normal text-[#0f1210]">{pkg.name}</h2>

        <div className="flex w-full items-center justify-between gap-3">
          <p className="font-ui text-[22px] leading-7 font-normal whitespace-nowrap text-ink-500">
            {pkg.price}
          </p>
          <button
            type="button"
            onClick={onAction}
            className="font-ui shrink-0 cursor-pointer text-[14px] leading-5 font-medium text-brand-500 underline underline-offset-2"
          >
            {actionLabel}
          </button>
        </div>

        {/*
          The toggle and its panel are one child of the gapped column: as two,
          the closed panel still takes a gap and the card stands 8px tall.
        */}
        <div className="flex w-full flex-col">
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls={panelId}
            className="flex w-full cursor-pointer items-center justify-between border-t border-grey-100 pt-2 text-left"
          >
            <span className="text-[14px] leading-5 font-normal text-grey-900">
              What&rsquo;s included
            </span>
            <img
              src={chevronDown}
              alt=""
              aria-hidden="true"
              width="24"
              height="24"
              className={`accordion-caret block size-6 shrink-0 ${open ? 'rotate-180' : ''}`}
            />
          </button>

          <div id={panelId} className="accordion-panel" data-open={open}>
            <div>
              <p className="pt-2 text-[14px] leading-5 font-normal text-grey-900">
                {pkg.description}
              </p>
              <ul className="flex w-full flex-col gap-1.5 pt-2">
                {pkg.benefits.map((benefit) => (
                  <li key={benefit} className="flex w-full items-start gap-1.5">
                    <img
                      src={checkBadge}
                      alt=""
                      aria-hidden="true"
                      width="20"
                      height="20"
                      draggable={false}
                      className="mt-px block size-5 shrink-0 object-contain"
                    />
                    <span className="min-w-px flex-1 text-[14px] leading-5 font-normal text-grey-900">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
