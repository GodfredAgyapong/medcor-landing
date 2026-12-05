import AppDownloadPill from './AppDownloadPill'
import { SECTIONS } from '../data/links'

const NAV_LINKS = [
  { label: 'Services', href: SECTIONS.services, active: true },
  { label: 'How it Works', href: SECTIONS.howItWorks },
  { label: 'Campaigns', href: SECTIONS.campaigns },
  { label: 'FAQ', href: SECTIONS.faq },
]

/**
 * `solid` draws the bar on its own green background, in the flow of the
 * page. That is how the legal pages use it; the landing page leaves it
 * floating over the hero.
 */
export default function NavBar({ solid = false }) {
  return (
    <header
      className={
        solid
          ? 'relative z-50 w-full bg-brand-500'
          : 'absolute inset-x-0 top-0 z-50'
      }
    >
      <nav className="container-page flex h-20 items-center justify-between">
        <a href={SECTIONS.top} className="font-display text-[24px] leading-7 text-brand-50">
          Medcor
        </a>

        <div className="flex h-10 items-center gap-8">
          <ul className="flex h-8 items-center gap-6">
            {NAV_LINKS.map(({ label, href, active }) => (
              <li key={label} className="flex h-full items-center">
                <a
                  href={href}
                  className={`flex h-full items-center justify-center py-2.5 text-[16px] leading-6 whitespace-nowrap text-brand-50 transition-colors hover:text-white ${
                    active ? 'border-b border-brand-50 font-medium' : 'font-normal'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <AppDownloadPill />
        </div>
      </nav>
    </header>
  )
}
