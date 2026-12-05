import instagramIcon from '../assets/icons/social/instagram.svg'
import twitterIcon from '../assets/icons/social/twitter.svg'
import linkedinIcon from '../assets/icons/social/linkedin.svg'
import Action from '../shared/Action'
import { LINKS, SECTIONS, linkOr, telHref } from '../data/links'

const SOCIALS = [
  { label: 'Medcor on Instagram', icon: instagramIcon, href: linkOr(LINKS.instagram) },
  { label: 'Medcor on X', icon: twitterIcon, href: linkOr(LINKS.x) },
  { label: 'Medcor on LinkedIn', icon: linkedinIcon, href: linkOr(LINKS.linkedin) },
  { label: 'Medcor on LinkedIn', icon: linkedinIcon, href: linkOr(LINKS.linkedin) },
]

// The mobile design lists different links from the desktop one.
const app = linkOr(LINKS.webApp)

const LINK_GROUPS = [
  {
    title: 'Local',
    links: [
      { label: 'Find hospitals', href: app },
      { label: 'Emergency Beds', href: app },
      { label: 'Pharmacies', href: app },
    ],
  },
  {
    title: 'For Teams',
    links: [
      { label: 'Browse Specialties', href: app },
      { label: 'Accreditation', href: linkOr(LINKS.waitlist) },
      { label: 'AMTC Concierge', href: SECTIONS.faq },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Medairbnb', href: SECTIONS.services },
      { label: 'For Hospitals', href: linkOr(LINKS.waitlist) },
      { label: 'Contact Us', href: telHref(LINKS.phone) },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: linkOr(LINKS.privacy) },
      { label: 'Terms of Sevice', href: linkOr(LINKS.terms) },
      { label: 'Data Protection', href: linkOr(LINKS.dataProtection) },
    ],
  },
]

export default function MobileFooter() {
  return (
    <footer className="flex w-full flex-col items-start gap-10 bg-brand-900 px-6 pt-12 pb-6">
      <div className="flex w-[208px] flex-col items-start gap-[18px]">
        <p className="font-display text-[24px] leading-7 whitespace-nowrap text-brand-50">Medcor</p>
        <ul className="flex w-full items-center gap-3">
          {SOCIALS.map(({ label, icon, href }, index) => (
            <li key={`${label}-${index}`}>
              <Action
                href={href}
                label={label}
                className="flex size-8 flex-col items-center justify-center rounded-[45px] bg-neutral-30 p-2.5"
              >
                <img loading="lazy" decoding="async" src={icon} alt="" width="16" height="16" className="block size-4" />
              </Action>
            </li>
          ))}
        </ul>
      </div>

      {/* Two columns of 163px at the design's 390px width; they stay 2-up on
          narrower phones rather than collapsing to a single column. */}
      <nav className="grid w-full grid-cols-2 items-start gap-x-4 gap-y-8 overflow-hidden">
        {LINK_GROUPS.map(({ title, links }) => (
          <div key={title} className="flex max-w-[163px] flex-col items-start gap-2">
            <p className="w-full text-[16px] leading-6 font-medium text-brand-50">{title}</p>
            {links.map(({ label, href }) => (
              <Action
                key={label}
                href={href}
                className="flex h-8 w-full flex-col items-start justify-center text-[14px] leading-5 font-normal text-brand-100"
              >
                {label}
              </Action>
            ))}
          </div>
        ))}
      </nav>

      {/* Oversized watermark, clipped to a 38px strip as in the design. */}
      {/*
        The design clips this to a 38px strip; here it shows in full. The size
        is capped at the design's 93.37px and shrinks on narrower phones so the
        word always fits between the gutters.
      */}
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden select-none">
        <p
          className="font-display text-center leading-none whitespace-nowrap text-[rgba(234,238,234,0.03)]"
          style={{ fontSize: 'min(93.37px, calc(27.5vw - 13.6px))' }}
        >
          Medcor
        </p>
      </div>
    </footer>
  )
}
