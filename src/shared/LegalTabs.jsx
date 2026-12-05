import { LEGAL_DOCS } from '../data/legal'

/**
 * The Privacy / Terms / Data Protection switcher that sits above every legal
 * page. Both sizes come straight from the design: 16/24 text in a 44px pill
 * on desktop, 14/20 in a 48px pill on mobile.
 */
export default function LegalTabs({ active, variant = 'desktop' }) {
  const mobile = variant === 'mobile'

  return (
    <nav
      aria-label="Legal documents"
      className={
        mobile
          ? 'flex items-center justify-center gap-[2px] rounded-2xl bg-grey-100 p-1'
          : 'inline-flex items-center justify-center gap-2 rounded-2xl bg-grey-100 p-1'
      }
    >
      {LEGAL_DOCS.map((doc) => {
        const current = doc.slug === active
        return (
          <a
            key={doc.slug}
            href={doc.path}
            aria-current={current ? 'page' : undefined}
            className={`flex flex-col items-center justify-center rounded-lg whitespace-nowrap text-[#46494b] transition-colors ${
              mobile ? 'px-[3.667px] py-2.5 text-[14px] leading-5' : 'px-2 py-1.5 text-[16px] leading-6'
            } ${current ? 'bg-white' : 'hover:bg-white/60'}`}
          >
            {doc.tab}
          </a>
        )
      })}
    </nav>
  )
}
