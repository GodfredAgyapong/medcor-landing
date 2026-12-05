import { useEffect, useState } from 'react'
import MobileAppPill from './MobileAppPill'
import closeIcon from '../assets/icons/close.svg'
import { SECTIONS } from '../data/links'

const LINKS = [
  { label: 'Services', href: SECTIONS.services, active: true },
  { label: 'How it Works', href: SECTIONS.howItWorks },
  { label: 'Campaigns', href: SECTIONS.campaigns },
  { label: 'FAQ', href: SECTIONS.faq },
]

export default function MobileNav() {
  const [open, setOpen] = useState(false)

  // Keep the page behind the full-screen menu from scrolling.
  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="flex h-16 w-full items-center justify-between bg-brand-500 py-2.5 pr-3 pl-6">
        <a href={SECTIONS.top} className="font-display text-[20px] leading-[23.333px] whitespace-nowrap text-brand-50">
          Medcor
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="relative size-11 overflow-hidden"
        >
          <span className="absolute top-[15px] left-3 block h-0.5 w-5 rounded-[1px] bg-brand-50" />
          <span className="absolute top-[21px] left-3 block h-0.5 w-5 rounded-[1px] bg-brand-50" />
          <span className="absolute top-[27px] left-3 block h-0.5 w-5 rounded-[1px] bg-brand-50" />
        </button>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 flex flex-col items-start gap-2 bg-brand-500 px-6 pb-8">
          <div className="flex h-16 w-full items-center justify-between">
            <span className="font-display text-[20px] leading-[23.333px] whitespace-nowrap text-brand-50">
              Medcor
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="block size-11"
            >
              <img loading="lazy" decoding="async" src={closeIcon} alt="" width="44" height="44" className="block size-11" />
            </button>
          </div>

          {LINKS.map(({ label, href, active }) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex h-8 items-center justify-center py-3 text-[16px] leading-6 whitespace-nowrap text-brand-50 ${
                active ? 'border-b border-brand-50 font-medium' : 'font-normal'
              }`}
            >
              {label}
            </a>
          ))}

          <div className="min-h-px w-[342px] flex-1" />

          <MobileAppPill className="w-full" />
        </div>
      ) : null}
    </>
  )
}
