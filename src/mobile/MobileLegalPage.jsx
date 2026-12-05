import MobileNav from './MobileNav'
import LegalTabs from '../shared/LegalTabs'
import LegalProse from '../shared/LegalProse'

/**
 * A legal document on the 390px mobile canvas: 64px nav, then 24px gaps all
 * the way down, with the type a step smaller than desktop (32/33.78 title,
 * 20/28 headings, 16/26 body).
 */
export default function MobileLegalPage({ doc }) {
  const intro = {
    body: 16,
    bodyLeading: doc.mobile.intro,
    heading: 20,
    headingLeading: doc.mobile.heading,
    spacer: doc.mobile.spacer,
  }
  const body = { ...intro, bodyLeading: 26 }

  return (
    <div className="relative w-full overflow-x-hidden bg-white">
      <MobileNav />
      <main className="w-full px-6 pt-6 pb-14">
        <LegalTabs active={doc.slug} variant="mobile" />

        <h1 className="font-display mt-6 text-center text-[32px] leading-[33.778px] text-ink-500">
          {doc.title}
        </h1>

        <div className="mt-6 flex flex-col gap-6">
          <LegalProse blocks={doc.intro.map((text) => ({ p: text }))} scale={intro} />
          <LegalProse blocks={doc.body} scale={body} bulletGap={doc.bulletGap} />
        </div>
      </main>
    </div>
  )
}
