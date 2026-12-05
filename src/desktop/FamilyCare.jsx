import familyPhoto from '../assets/images/family-care.webp'
import benefitIcon from '../assets/icons/benefit-dot.webp'
import Action from '../shared/Action'
import { LINKS, linkOr, telHref } from '../data/links'
import Reveal from '../shared/Reveal'

// `leading` differs per row in the design: 26 / 24 / 26.
const BENEFITS = [
  { lead: 'Know Mum is truly fine.', rest: 'Lab tests with results explained.', leading: 26 },
  { lead: 'Someone there when you can’t be.', rest: 'Home visits and pick-ups.', leading: 24 },
  {
    lead: 'Clear price, pay from anywhere.',
    rest: 'Quote first, then pay by link or MoMo.',
    leading: 26,
  },
]

export default function FamilyCare() {
  return (
    <section id="campaigns" className="relative h-[667px] w-full overflow-hidden bg-white">
      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        <img loading="lazy" decoding="async"
          src={familyPhoto}
          alt="Three generations of a family embracing on a sofa"
          className="pointer-events-none absolute top-1/2 left-[628px] h-[475px] w-[711px] -translate-y-1/2 rounded-[36px] object-cover"
        />

        <div className="absolute top-1/2 left-[97px] flex w-[479px] -translate-y-1/2 flex-col gap-8">
          <Reveal className="flex w-full flex-col gap-5">
            <h2 className="font-display w-full text-[40px] leading-[49px] text-ink-900">
              Care for Mum &amp; Dad
            </h2>
            <p className="w-full text-[16px] leading-[26px] font-normal text-ink-500">
              Find, book and pay for care across vetted private hospitals in Ghana, with 50% off the
              basic consultation fee during the first week.
            </p>
          </Reveal>

          <ul className="flex w-[416px] flex-col gap-2.5 py-2.5">
            {BENEFITS.map(({ lead, rest, leading }) => (
              <li key={lead} className="flex items-center gap-[9px]">
                <img loading="lazy" decoding="async"
                  src={benefitIcon}
                  alt=""
                  aria-hidden="true"
                  width="16"
                  height="16"
                  className="block size-4 shrink-0 object-contain"
                />
                <p
                  className="text-[14px] font-normal whitespace-nowrap"
                  style={{ lineHeight: `${leading}px` }}
                >
                  <span className="font-medium text-ink-500">{lead}</span>{' '}
                  <span className="text-[#494d4a]">{rest}</span>
                </p>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <Action
              href={linkOr(LINKS.webApp)}
              className="flex h-10 items-center justify-center rounded-full bg-brand-500 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50 hover:opacity-90"
            >
              Request Booking
            </Action>
            <Action
              href={telHref(LINKS.phone)}
              className="flex h-10 items-center justify-center rounded-full bg-brand-50 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-900 hover:opacity-90"
            >
              Call Us
            </Action>
          </div>
        </div>
      </div>
    </section>
  )
}
