import NavBar from './NavBar'
import Hero from './Hero'
import ProblemSection from './ProblemSection'
import SolutionSection from './SolutionSection'
import FamilyCare from './FamilyCare'
import HowItWorks from './HowItWorks'
import BenefitsSection from './BenefitsSection'
import WaitlistCta from './WaitlistCta'
import FaqSection from './FaqSection'
import Footer from './Footer'

/** The 1440x8127 desktop canvas, exactly as drawn in Figma. */
export default function DesktopPage() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <FamilyCare />
        <HowItWorks />
        {/* The design stacks these with a 2px overlap and two 4px gaps. */}
        <BenefitsSection />
        <WaitlistCta />
        <FaqSection />
      </main>
      <Footer />
    </>
  )
}
