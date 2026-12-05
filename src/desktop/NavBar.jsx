import AppDownloadPill from './AppDownloadPill'

const NAV_LINKS = [
  { label: 'Services', href: '#services', active: true },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Campaigns', href: '#campaigns' },
  { label: 'FAQ', href: '#faq' },
]

export default function NavBar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="container-page flex h-20 items-center justify-between">
        <a href="#top" className="font-display text-[24px] leading-7 text-brand-50">
          Medairbnb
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
