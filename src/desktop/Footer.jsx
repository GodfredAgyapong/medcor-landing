import instagramIcon from '../assets/icons/social/instagram.svg'
import twitterIcon from '../assets/icons/social/twitter.svg'
import linkedinIcon from '../assets/icons/social/linkedin.svg'

const SOCIALS = [
  { label: 'Instagram', icon: instagramIcon, href: '#' },
  { label: 'X', icon: twitterIcon, href: '#' },
  { label: 'LinkedIn', icon: linkedinIcon, href: '#' },
  { label: 'LinkedIn', icon: linkedinIcon, href: '#' },
]

const LINK_GROUPS = [
  {
    title: 'Local',
    width: 'w-[118px]',
    links: ['Find hospitals', 'Emergency Beds', 'Pharmacies'],
  },
  {
    title: 'Tourism',
    width: 'w-[133px]',
    links: ['Browse Specialties', 'AMTC Concierge'],
  },
  {
    title: 'Company',
    width: 'w-[133px]',
    links: ['About Medcor', 'For Hospitals', 'Contact Us'],
  },
  {
    title: 'Legal',
    width: 'w-[121px]',
    links: ['Privacy Policy', 'Terms of Sevice', 'Data Protection'],
  },
]

export default function Footer() {
  return (
    <footer className="relative mt-[4px] h-[526px] w-full overflow-hidden bg-brand-900">
      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        <div className="absolute top-[151px] left-[88px] flex items-start gap-[279px]">
          {/* Brand + socials */}
          <div className="flex w-[208px] flex-col gap-[18px]">
            <p className="font-display text-[24px] leading-7 whitespace-nowrap text-brand-50">
              Medcor
            </p>
            <ul className="flex w-full items-center gap-3">
              {SOCIALS.map(({ label, icon, href }, index) => (
                <li key={`${label}-${index}`}>
                  <a
                    href={href}
                    aria-label={label}
                    className="flex size-8 flex-col items-center justify-center rounded-[45px] bg-neutral-30 p-2.5 transition-opacity hover:opacity-80"
                  >
                    <img src={icon} alt="" width="16" height="16" className="block size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <nav className="flex w-[776px] items-start gap-[77px] px-4">
            {LINK_GROUPS.map(({ title, width, links }) => (
              <div key={title} className={`flex flex-col gap-[19px] ${width}`}>
                <p className="w-full text-[16px] leading-6 font-medium text-brand-50">{title}</p>
                <ul className="flex w-full flex-col gap-2 text-[14px] leading-5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[14px] leading-5 font-normal text-brand-100 transition-colors hover:text-brand-50"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Oversized watermark, clipped by the footer so 65% of the letterforms
            show. The glyphs are 268px tall at 350px, so 174px stays visible and
            the element sits 357px down from the top of the 526px footer. */}
        <p
          aria-hidden="true"
          className="font-display pointer-events-none absolute top-[357px] left-1/2 w-full -translate-x-1/2 text-center text-[350px] leading-none whitespace-nowrap text-[rgba(234,238,234,0.03)] select-none"
        >
          Medcor
        </p>
      </div>
    </footer>
  )
}
