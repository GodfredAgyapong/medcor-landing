import instagramIcon from '../assets/icons/social/instagram.svg'
import twitterIcon from '../assets/icons/social/twitter.svg'
import linkedinIcon from '../assets/icons/social/linkedin.svg'

const SOCIALS = [
  { label: 'Instagram', icon: instagramIcon },
  { label: 'X', icon: twitterIcon },
  { label: 'LinkedIn', icon: linkedinIcon },
  { label: 'LinkedIn', icon: linkedinIcon },
]

// The mobile design lists different links from the desktop one.
const LINK_GROUPS = [
  { title: 'Local', links: ['Find hospitals', 'Emergency Beds', 'Pharmacies'] },
  { title: 'For Teams', links: ['Browse Specialties', 'Accreditation', 'AMTC Concierge'] },
  { title: 'Company', links: ['About Medairbnb', 'For Hospitals', 'Contact Us'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Sevice', 'Data Protection'] },
]

export default function MobileFooter() {
  return (
    <footer className="flex w-full flex-col items-start gap-10 bg-brand-900 px-6 pt-12 pb-6">
      <div className="flex w-[208px] flex-col items-start gap-[18px]">
        <p className="font-display text-[24px] leading-7 whitespace-nowrap text-brand-50">Medcor</p>
        <ul className="flex w-full items-center gap-3">
          {SOCIALS.map(({ label, icon }, index) => (
            <li key={`${label}-${index}`}>
              <a
                href="#"
                aria-label={label}
                className="flex size-8 flex-col items-center justify-center rounded-[45px] bg-neutral-30 p-2.5"
              >
                <img src={icon} alt="" width="16" height="16" className="block size-4" />
              </a>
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
            {links.map((link) => (
              <a
                key={link}
                href="#"
                className="flex h-8 w-full flex-col items-start justify-center text-[14px] leading-5 font-normal text-brand-100"
              >
                {link}
              </a>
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
