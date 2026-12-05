import openBeds from '../assets/images/benefits/open-beds.webp'
import pricesUpfront from '../assets/images/benefits/prices-upfront.webp'
import bookABed from '../assets/images/benefits/book-a-bed.webp'
import orderMedicines from '../assets/images/benefits/order-medicines.webp'
import Reveal from '../shared/Reveal'

/** Crop geometry per card, straight from the mobile design. */
const CARDS = [
  {
    title: 'See open beds at a glance',
    description:
      'Live bed status by ward, with the time it was updated. No more calling hospital after hospital',
    height: 348.537,
    image: { src: openBeds, left: -116.18, top: -61.21, width: 579.196, height: 409.744 },
  },
  {
    title: 'Prices Upfront',
    description: 'See the fee on every card before you book.',
    height: 152.45,
    image: { src: pricesUpfront, left: 0, top: 0, width: 311.7, height: 224.415 },
  },
  {
    title: 'Book appointments easily',
    description: 'Pick a real open slot in just a few steps',
    height: 152.311,
    image: {
      src: bookABed,
      left: 'calc(50% - 1.27px)',
      top: -93.99,
      width: 217.425,
      height: 470.521,
      centerX: true,
    },
  },
  {
    title: 'Easily order for medicines',
    description: 'Order drugs at the comfort of your home',
    height: 151.069,
    image: {
      src: orderMedicines,
      left: '50%',
      top: 'calc(50% + 55.04px)',
      width: 423.069,
      height: 299.33,
      centerX: true,
      centerY: true,
    },
  },
  {
    // Illustration slot is empty in the design.
    title: 'Book appointments easily',
    description: 'Pick a real open slot in just a few steps',
    height: 152.172,
    image: null,
  },
]

export default function MobileBenefits() {
  return (
    <section className="flex w-full flex-col items-center gap-4 px-6 py-14">
      {/* Intro */}
      <Reveal className="flex w-full flex-col items-center gap-3 overflow-hidden pb-4">
        <p className="w-full text-center text-[14px] leading-5 font-normal text-black">
          WHY MEDCOR
        </p>
        {/* 303px keeps the design's two-line break. */}
        <h2 className="font-display w-[303px] text-center text-[28px] leading-9 text-[#031a00]">
          Care that is easier to find, and easier to trust
        </h2>
        <p className="w-full text-center text-[16px] leading-6 font-normal text-[#002d2a]">
          Fewer calls, clearer prices, one trusted network
        </p>
      </Reveal>

      {CARDS.map(({ title, description, height, image }, index) => (
        <article
          key={`${title}-${index}`}
          className="flex w-full flex-col items-start gap-4 overflow-hidden rounded-[24px] bg-grey-100 px-4 pt-4 pb-5"
        >
          <div
            className="relative w-full shrink-0 overflow-hidden rounded-[12px] bg-white"
            style={{ height }}
          >
            {image ? (
              <img loading="lazy" decoding="async"
                src={image.src}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute max-w-none object-cover"
                style={{
                  left: image.left,
                  top: image.top,
                  width: image.width,
                  height: image.height,
                  transform: [
                    image.centerX ? 'translateX(-50%)' : '',
                    image.centerY ? 'translateY(-50%)' : '',
                  ]
                    .filter(Boolean)
                    .join(' '),
                }}
              />
            ) : null}
          </div>

          <div className="flex w-full flex-col items-start gap-1.5 overflow-hidden px-1">
            <h3 className="w-full text-[22px] leading-7 font-normal text-ink-500">{title}</h3>
            <p className="w-full text-[15px] leading-[22px] font-normal text-grey-900">
              {description}
            </p>
          </div>
        </article>
      ))}
    </section>
  )
}
