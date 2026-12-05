import NavBar from './NavBar'
import LegalTabs from '../shared/LegalTabs'
import LegalProse from '../shared/LegalProse'

/**
 * A legal document on the 1440px desktop canvas.
 *
 * Vertical rhythm, straight from the design: 80px nav, 48px, the tab
 * switcher, 48px, the 36/38 Gelica title, 48px, then an 821px column whose
 * 803px intro and full-width body are 72px apart.
 */
export default function LegalPage({ doc }) {
  const intro = {
    body: 18,
    bodyLeading: doc.desktop.intro,
    heading: 27,
    headingLeading: doc.desktop.heading,
    spacer: doc.desktop.spacer,
  }
  const body = { ...intro, bodyLeading: 30 }

  return (
    <>
      <NavBar solid />
      <main className="bg-white pb-[120px]">
        <div className="flex justify-center pt-12">
          <LegalTabs active={doc.slug} />
        </div>

        <h1 className="font-display mt-12 text-center text-[36px] leading-[38px] text-ink-500">
          {doc.title}
        </h1>

        <div className="mx-auto mt-12 flex w-[821px] flex-col gap-[72px]">
          <LegalProse
            className="w-[803px]"
            blocks={doc.intro.map((text) => ({ p: text }))}
            scale={intro}
          />
          <LegalProse blocks={doc.body} scale={body} bulletGap={doc.bulletGap} />
        </div>
      </main>
    </>
  )
}
