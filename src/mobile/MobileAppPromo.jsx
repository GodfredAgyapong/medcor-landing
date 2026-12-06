import appStoreIconLight from '../assets/icons/app-store-light.svg'
import googlePlayIconLight from '../assets/icons/google-play-light.svg'
import photo from '../assets/images/waitlist-background.webp'
import Action from '../shared/Action'
import { LINKS, linkOr } from '../data/links'
import { useWaitlist } from '../shared/waitlist'
import Reveal from '../shared/Reveal'

export default function MobileAppPromo() {
  const { open: openWaitlist } = useWaitlist()
  return (
    <section id="waitlist" className="relative flex w-full flex-col items-start overflow-hidden">
      {/* The photo doubles as the section's soft green backdrop. */}
      <img loading="lazy" decoding="async"
        src={photo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-[-3.85%] h-[142.86%] w-[384.62%] max-w-none"
      />

      <Reveal className="relative flex w-full flex-col items-start gap-5 overflow-hidden px-6 pt-14 pb-2">
        {/* 290px keeps the design's three-line break. */}
        <h2 className="font-display w-[296px] text-[32px] leading-10 text-ink-500">
          Be part of Medcor. Revolutionize healthcare in Africa
        </h2>

        <p className="w-full text-[16px] leading-6 font-normal text-[#002d2a]">
          Join the Medcor waitlist for priority access to instant specialist bookings, real-time bed
          tracking, lab scheduling, and fast medication delivery—all in one place
        </p>

        <div className="flex items-start gap-3 overflow-hidden pt-2">
          <Action
            href={linkOr(LINKS.appStore)}
            label="Get the Medcor app"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 p-4"
          >
            <span className="flex items-center gap-0.5 border-r border-brand-50 pr-2">
              <img loading="lazy" decoding="async" src={appStoreIconLight} alt="" width="24" height="24" className="block size-6" />
              <img loading="lazy" decoding="async"
                src={googlePlayIconLight}
                alt=""
                width="24"
                height="24"
                className="block size-6"
              />
            </span>
            <span className="font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50">
              Coming Soon
            </span>
          </Action>
          <Action
            onClick={openWaitlist}
            className="flex h-12 items-center justify-center rounded-full border border-brand-50 bg-brand-50 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-900"
          >
            Join Waitlist
          </Action>
        </div>
      </Reveal>

      {/* Phone photo: a 390x440 window onto the same image. */}
      <div className="relative h-[440px] w-full shrink-0 overflow-hidden">
        <img loading="lazy" decoding="async"
          src={photo}
          alt="The Medcor app open on a phone"
          className="pointer-events-none absolute top-[-117.11px] left-[-346.76px] h-[791.886px] w-[1208.579px] max-w-none object-cover"
        />
      </div>
    </section>
  )
}
