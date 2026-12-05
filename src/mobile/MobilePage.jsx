import MobileNav from './MobileNav'
import MobileHero from './MobileHero'
import MobileProblem from './MobileProblem'
import MobileSolution from './MobileSolution'
import MobileFamilyCare from './MobileFamilyCare'
import MobileHowItWorks from './MobileHowItWorks'
import MobileBenefits from './MobileBenefits'
import MobileAppPromo from './MobileAppPromo'
import MobileFaq from './MobileFaq'
import MobileFooter from './MobileFooter'

/** The 390px mobile canvas. Sections stretch to fill wider phones. */
export default function MobilePage() {
  return (
    <div className="relative w-full overflow-x-hidden bg-white">
      <MobileNav />
      <main>
        <MobileHero />
        <MobileProblem />
        <MobileSolution />
        <MobileFamilyCare />
        <MobileHowItWorks />
        <MobileBenefits />
        <MobileAppPromo />
        <MobileFaq />
      </main>
      <MobileFooter />
    </div>
  )
}
