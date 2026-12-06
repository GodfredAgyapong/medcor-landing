import checkBadge from '../assets/icons/check-badge.webp'

/**
 * The package that sits beside the booking form.
 *
 * The button is always drawn, because the card's 494px height in the file
 * depends on it. It only does something once there is a second package to
 * move to; the file names this one "A. Essential Health Check" and sketches a
 * deck of them, but only A's copy exists, so with one package the button is
 * disabled rather than dead.
 */
export default function PackageCard({ pkg, onChange, className = '' }) {
  return (
    <article
      className={`flex flex-col gap-[47px] rounded-[8px] border border-brand-100 bg-brand-50 p-4 ${className}`.trim()}
    >
      <div className="flex w-full items-center justify-between text-[16px] leading-6 font-medium whitespace-nowrap">
        <span className="text-brand-900">{pkg.badge}</span>
        <span className="text-grey-900">{pkg.note}</span>
      </div>

      <div className="flex w-full flex-col items-center gap-8 rounded-[16px] border border-brand-100 bg-white p-4">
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
          onClick={onChange}
          disabled={!onChange}
          className="font-ui flex h-12 w-[342px] max-w-full items-center justify-center rounded-[100px] bg-brand-500 text-[14px] leading-5 font-medium text-brand-50 transition-opacity not-disabled:cursor-pointer hover:not-disabled:opacity-90 disabled:opacity-60"
        >
          Change Package
        </button>
      </div>
    </article>
  )
}
