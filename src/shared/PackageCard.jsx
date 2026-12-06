import checkBadge from '../assets/icons/check-badge.webp'

/**
 * One care package.
 *
 * Only package A carries the badge row in the file, which is why it is 494px
 * tall against the others' 389-423. In the deck every card is held at the
 * same height so the fan reads as a hand of cards; `tall` does that, pinning
 * the button to the bottom.
 */
export default function PackageCard({
  pkg,
  actionLabel = 'Change Package',
  onAction,
  tall = false,
  interactive = true,
  className = '',
}) {
  return (
    <article
      className={`flex flex-col gap-[47px] rounded-[8px] border border-brand-100 bg-brand-50 p-4 ${
        tall ? 'h-[494px]' : ''
      } ${className}`.trim()}
    >
      {pkg.badge ? (
        <div className="flex w-full items-center justify-between text-[16px] leading-6 font-medium whitespace-nowrap">
          <span className="text-brand-900">{pkg.badge}</span>
          <span className="text-grey-900">{pkg.note}</span>
        </div>
      ) : null}

      <div
        className={`flex w-full flex-col items-center gap-8 rounded-[16px] border border-brand-100 bg-white p-4 ${
          tall ? 'min-h-px flex-1 justify-between' : ''
        }`}
      >
        <div className="flex w-full flex-col items-end gap-6">
          <div className="flex w-full flex-col gap-4">
            <div className="flex w-full flex-col gap-2 border-b border-[#dfe2e0] pb-2">
              <h2 className="w-full text-[24px] leading-6 font-normal text-[#0f1210]">{pkg.name}</h2>
              <p className="w-full text-[16px] leading-6 font-normal text-grey-900">
                {pkg.description}
              </p>
            </div>

            <ul className="flex w-full flex-col gap-2.5 py-2.5">
              {pkg.benefits.map((benefit) => (
                <li key={benefit} className="flex w-full items-center gap-[7px]">
                  <img
                    src={checkBadge}
                    alt=""
                    aria-hidden="true"
                    width="24"
                    height="24"
                    /* Otherwise a mouse drag off an icon becomes a native
                       image drag and the deck's swipe never starts. */
                    draggable={false}
                    className="block size-6 shrink-0 object-contain"
                  />
                  <span className="min-w-px flex-1 text-[16px] leading-6 font-normal text-grey-900">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="font-ui w-full text-[32px] leading-6 font-normal text-ink-500">{pkg.price}</p>
        </div>

        <button
          type="button"
          onClick={onAction}
          tabIndex={interactive ? undefined : -1}
          aria-hidden={interactive ? undefined : 'true'}
          className="font-ui flex h-12 w-[342px] max-w-full cursor-pointer items-center justify-center rounded-[100px] bg-brand-500 text-[14px] leading-5 font-medium text-brand-50 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
        >
          {actionLabel}
        </button>
      </div>
    </article>
  )
}
