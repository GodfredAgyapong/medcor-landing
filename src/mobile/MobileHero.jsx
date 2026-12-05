import MobileAppPill from './MobileAppPill'
import heroMockup from '../assets/images/hero-app-mockup.webp'
import Action from '../shared/Action'
import { useWaitlist } from '../shared/waitlist'

export default function MobileHero() {
  const { open: openWaitlist } = useWaitlist()
  return (
    <section id="top" className="flex w-full flex-col items-center gap-8 bg-brand-500 pt-8 pb-10">
      <div className="flex w-full flex-col items-start gap-6 px-6">
        <h1 className="font-display w-[213.75px] text-[40px] text-white">
          <span className="hero-rise mb-2.5 block leading-[30.625px] whitespace-nowrap">
            Every kind of care,
          </span>
          <span
            className="hero-rise block leading-[30.625px] whitespace-nowrap"
            style={{ animationDelay: '110ms' }}
          >
            in one place
          </span>
        </h1>
        <p
          className="hero-rise w-full text-[16px] leading-6 font-normal text-white"
          style={{ animationDelay: '220ms' }}
        >
          Find a specialist, a hospital bed, a lab test or your medicine in minutes. No phone calls,
          no queues.
        </p>
        <div
          className="hero-rise flex items-start gap-3 overflow-hidden"
          style={{ animationDelay: '320ms' }}
        >
          <MobileAppPill />
          <Action
            onClick={openWaitlist}
            className="flex h-12 items-center justify-center rounded-full border border-brand-50 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50"
          >
            Join Waitlist
          </Action>
        </div>
      </div>

      <img
        fetchPriority="high"
        decoding="async"
        src={heroMockup}
        alt="The Medcor web app and mobile app side by side"
        className="hero-fade w-[calc(100%-24px)] shrink-0 self-center object-cover"
        style={{ aspectRatio: '366 / 193.679', animationDelay: '420ms' }}
      />
    </section>
  )
}
