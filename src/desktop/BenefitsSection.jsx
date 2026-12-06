import openBeds from '../assets/images/benefits/open-beds.webp'
import bookABed from '../assets/images/benefits/book-a-bed.webp'
import pricesUpfront from '../assets/images/benefits/prices-upfront.webp'
import orderMedicines from '../assets/images/benefits/order-medicines.webp'
import emergencyIcon from '../assets/images/emergency-icon.webp'
import Reveal from '../shared/Reveal'

function BenefitCopy({ title, description }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <h3 className="text-[28px] leading-[38px] font-normal text-ink-500">{title}</h3>
      <p className="text-[16px] leading-6 font-normal text-grey-900">{description}</p>
    </div>
  )
}

export default function BenefitsSection() {
  return (
    <section className="dot-grid relative -mt-[2px] w-full pt-[63px] pb-[214px]">
      {/* Intro */}
      <Reveal className="mx-auto flex flex-col items-center gap-4 text-center">
        <p className="text-[16px] leading-6 font-normal text-black">WHY MEDCOR</p>
        <div className="flex w-[836px] flex-col items-center gap-2">
          <h2 className="font-display w-full text-[36px] leading-[48px] text-[#031a00]">
            Care that is easier to find, and easier to trust
          </h2>
          <p className="w-[531px] text-[16px] leading-6 font-normal text-[#002d2a]">
            Fewer calls, clearer prices, one trusted network
          </p>
        </div>
      </Reveal>

      {/* Bento grid */}
      <div className="mx-auto mt-16 flex w-[1245px] flex-col gap-5">
        {/* 852px tall: two 416px rows with a 20px gutter. */}
        <div className="grid h-[852px] grid-cols-2 grid-rows-2 gap-x-[22px] gap-y-5">
          {/* Tall card, spans both rows */}
          <article className="col-start-1 row-span-2 flex w-[611px] flex-col gap-[62px] overflow-hidden rounded-[32px] bg-grey-100 p-8">
            <BenefitCopy
              title="See open beds at a glance"
              description="Live bed status by ward, with the time it was updated. No more calling hospital after hospital"
            />
            <div className="bento-zoom relative h-[615px] w-full shrink-0 overflow-hidden rounded-[16px] bg-white">
              <img loading="lazy" decoding="async"
                src={openBeds}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-[-108px] left-[-205px] h-[723px] w-[1022px] max-w-none object-cover"
              />
            </div>
          </article>

          {/* Top right */}
          <article className="col-start-2 row-start-1 flex flex-col gap-4 overflow-hidden rounded-[32px] bg-grey-100 p-8">
            <div className="bento-zoom relative h-[269px] w-full shrink-0 overflow-hidden rounded-[16px] bg-white">
              <img loading="lazy" decoding="async"
                src={pricesUpfront}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-[396px] w-[550px] max-w-none object-cover"
              />
            </div>
            <BenefitCopy
              title="Prices Upfront"
              description="See the fee on every card before you book."
            />
          </article>

          {/* Bottom right */}
          <article className="col-start-2 row-start-2 flex flex-col gap-4 overflow-hidden rounded-[32px] bg-grey-100 p-8">
            <div className="bento-zoom relative h-[269px] w-full shrink-0 overflow-hidden rounded-[16px] bg-white">
              <img loading="lazy" decoding="async"
                src={bookABed}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-[-166px] left-[calc(50%-2.25px)] h-[831px] w-[384px] max-w-none -translate-x-1/2 object-cover"
              />
            </div>
            <BenefitCopy
              title="Book appointments easily"
              description="Pick a real open slot in just a few steps"
            />
          </article>
        </div>

        {/* Bottom row */}
        <div className="flex w-full items-stretch gap-[15px]">
          <article className="flex flex-1 flex-col gap-4 rounded-[32px] bg-grey-100 p-8">
            <div className="bento-zoom relative h-[269px] w-full shrink-0 overflow-hidden rounded-[16px] bg-white">
              <img loading="lazy" decoding="async"
                src={orderMedicines}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-[calc(50%+98px)] left-1/2 h-[533px] w-[754px] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
              />
            </div>
            <BenefitCopy
              title="Easily order for medicines"
              description="Order drugs at the comfort of your home"
            />
          </article>

          <article className="flex flex-1 flex-col gap-4 rounded-[32px] bg-grey-100 p-8">
            {/*
              In Figma this is a cropped phone frame, but only the prompt shows
              through the 269px window. Built as markup rather than a flat
              export: Figma renders frames at 1x, which would be soft on a 2x
              screen, and the mobile design draws this same prompt as markup.
              The 53px offset puts it exactly where the crop does.
            */}
            <div className="bento-zoom flex h-[269px] w-full shrink-0 flex-col items-center overflow-hidden rounded-[16px] bg-[#f8f9f8] pt-[53px]">
              <div className="bento-zoom-inner flex w-[215px] flex-col items-center gap-4">
                <img
                  loading="lazy"
                  decoding="async"
                  src={emergencyIcon}
                  alt=""
                  aria-hidden="true"
                  width="131"
                  height="87"
                  className="block h-[87px] w-[131px] object-contain"
                />
                <div className="flex w-full flex-col items-center gap-2 text-center">
                  <p className="w-full text-[18px] leading-6 font-normal text-ink-500">
                    Is someone in danger?
                  </p>
                  <p className="w-full text-[14px] leading-5 font-normal text-grey-900">
                    Are you or any of your relatives at health risk?
                  </p>
                </div>
              </div>
            </div>
            <BenefitCopy
              title="Emergency? Get help instantly"
              description="Need urgent assistance? Access help as quick as possible"
            />
          </article>
        </div>
      </div>
    </section>
  )
}
