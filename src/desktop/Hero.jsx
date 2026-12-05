import AppDownloadPill from './AppDownloadPill'
import heroMockup from '../assets/images/hero-app-mockup.webp'
import Action from '../shared/Action'
import { useWaitlist } from '../shared/waitlist'

export default function Hero() {
  const { open: openWaitlist } = useWaitlist()
  return (
    <section id="top" className="relative h-[667px] w-full overflow-hidden bg-brand-500">
      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        {/* Product mockup */}
        <img
          fetchPriority="high"
          decoding="async"
          src={heroMockup}
          alt="The Medcor web app and mobile app side by side"
          className="hero-fade pointer-events-none absolute top-[calc(50%-3px)] left-[629px] h-[399px] w-[754px] -translate-y-1/2 object-cover"
          style={{ animationDelay: '420ms' }}
        />

        {/* Copy + actions */}
        <div className="absolute top-1/2 left-[101px] flex w-[549px] -translate-y-1/2 flex-col gap-12">
          <div className="flex flex-col gap-[45px] text-white">
            {/* Two 49px lines with a 16px gap — a 114px block, as in the design. */}
            <h1 className="font-display text-[64px]">
              <span className="hero-rise mb-4 block leading-[49px]">Every kind of care,</span>
              <span
                className="hero-rise block leading-[49px]"
                style={{ animationDelay: '110ms' }}
              >
                in one place
              </span>
            </h1>
            <p
              className="hero-rise w-[429px] text-[16px] leading-6 font-normal"
              style={{ animationDelay: '220ms' }}
            >
              Find a specialist, a hospital bed, a lab test or your medicine in minutes. No phone
              calls, no queues.
            </p>
          </div>

          <div className="hero-rise flex items-center gap-[13px]" style={{ animationDelay: '320ms' }}>
            <AppDownloadPill />
            <Action
              onClick={openWaitlist}
              className="group flex h-10 items-center justify-center rounded-full border border-brand-50 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50"
            >
              Join Waitlist
              {/*
                On hover the button stays outlined and an arrow slides out
                instead of the pill filling. The 0fr/1fr grid animates the
                width without having to measure the arrow.
              */}
              <span className="grid grid-cols-[0fr] duration-300 ease-out group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] motion-safe:transition-[grid-template-columns]">
                <span className="overflow-hidden">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="ml-1.5 block size-4 shrink-0"
                  >
                    <path
                      d="M2.5 8h11m0 0L9 3.5M13.5 8 9 12.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </span>
            </Action>
          </div>
        </div>
      </div>
    </section>
  )
}
