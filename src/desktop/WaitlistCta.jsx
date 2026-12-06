import AppDownloadPill from './AppDownloadPill'
import background from '../assets/images/waitlist-background.webp'
import Action from '../shared/Action'
import { useWaitlist } from '../shared/waitlist'
import Reveal from '../shared/Reveal'

export default function WaitlistCta() {
  const { open: openWaitlist } = useWaitlist()
  return (
    <section id="waitlist" className="relative h-[774px] w-full overflow-hidden bg-white">
      {/* The photo is a 2126x1393 plate anchored at (-3, -206) in the design. */}
      <img loading="lazy" decoding="async"
        src={background}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[-206px] left-[-3px] h-[1393px] w-[2126px] max-w-none object-cover"
      />

      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        <Reveal className="absolute top-[223px] left-[100px] flex w-[716px] flex-col gap-8">
          <h2 className="font-display w-full text-[48px] leading-[60px] text-ink-500">
            Be part of Medcor. Revolutionize healthcare in Africa
          </h2>
          <p className="w-[622px] text-[16px] leading-6 font-normal text-[#002d2a]">
            Join the Medcor waitlist for priority access to instant specialist bookings, real-time
            bed tracking, lab scheduling, and fast medication delivery—all in one place
          </p>
        </Reveal>

        <div className="absolute top-[491px] left-[100px] flex items-center gap-[13px]">
          <AppDownloadPill variant="green" />
          <Action
            onClick={openWaitlist}
            className="flex h-10 items-center justify-center rounded-full border border-brand-50 bg-brand-50 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-900 hover:opacity-90"
          >
            Join Waitlist
          </Action>
        </div>
      </div>
    </section>
  )
}
