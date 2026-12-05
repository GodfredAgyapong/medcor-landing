import familyPhoto from '../assets/images/family-care.webp'
import benefitIcon from '../assets/icons/benefit-dot.webp'
import Action from '../shared/Action'
import { LINKS, linkOr, telHref } from '../data/links'
import Reveal from '../shared/Reveal'

// `leading` and the icon's top nudge differ per row in the design.
const BENEFITS = [
  {
    lead: 'Know Mum is truly fine.',
    rest: 'Lab tests with results explained.',
    leading: 26,
    iconTop: 6,
  },
  {
    lead: 'Someone there when you can’t be.',
    rest: 'Home visits and pick-ups.',
    leading: 24,
    iconTop: 5,
  },
  {
    lead: 'Clear price, pay from anywhere.',
    rest: 'Quote first, then pay by link or MoMo.',
    leading: 26,
    iconTop: 5,
  },
]

export default function MobileFamilyCare() {
  return (
    <section
      id="campaigns"
      className="flex w-full flex-col items-start gap-6 bg-white px-6 py-12"
    >
      <img loading="lazy" decoding="async"
        src={familyPhoto}
        alt="Three generations of a family embracing on a sofa"
        className="h-[280px] w-full shrink-0 rounded-[24px] object-cover"
      />

      <Reveal className="flex w-full flex-col gap-6" stagger={80}>
        <h2 className="font-display text-[32px] leading-[42px] text-ink-900">
          Care for Mum &amp; Dad
        </h2>

        <p className="w-full text-[16px] leading-[26px] font-normal text-ink-500">
          Find, book and pay for care across vetted private hospitals in Ghana, with 50% off the
          basic consultation fee during the first week.
        </p>
      </Reveal>

      <ul className="flex w-full flex-col items-start gap-3 overflow-hidden">
        {BENEFITS.map(({ lead, rest, leading, iconTop }) => (
          <li key={lead} className="flex w-full items-start gap-[9px] overflow-hidden">
            <span className="flex shrink-0 items-center" style={{ paddingTop: iconTop }}>
              <img loading="lazy" decoding="async"
                src={benefitIcon}
                alt=""
                aria-hidden="true"
                width="16"
                height="16"
                className="block size-4 object-contain"
              />
            </span>
            <p
              className="min-w-px flex-1 text-[14px] font-normal"
              style={{ lineHeight: `${leading}px` }}
            >
              <span className="font-medium text-ink-500">{lead}</span>{' '}
              <span className="text-[#494d4a]">{rest}</span>
            </p>
          </li>
        ))}
      </ul>

      <div className="flex w-full items-start gap-3">
        <Action
          href={linkOr(LINKS.webApp)}
          className="flex h-12 min-w-px flex-1 items-center justify-center rounded-full bg-brand-500 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50"
        >
          Request Booking
        </Action>
        <Action
          href={telHref(LINKS.phone)}
          className="flex h-12 min-w-px flex-1 items-center justify-center rounded-full bg-brand-50 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-900"
        >
          Call Us
        </Action>
      </div>
    </section>
  )
}
