import { useState } from 'react'
import background from '../assets/images/how-it-works-background-mobile.webp'
import caretCircleDown from '../assets/icons/caret-circle-down.svg'
import step1Icon from '../assets/icons/steps/step-1.webp'
import step2Icon from '../assets/icons/steps/step-2.webp'
import step3Icon from '../assets/icons/steps/step-3.webp'
import step4Icon from '../assets/icons/steps/step-4.webp'
import Action from '../shared/Action'
import { LINKS, linkOr } from '../data/links'
import { useWaitlist } from '../shared/waitlist'
import Reveal from '../shared/Reveal'
import useInViewVideo from '../hooks/useInViewVideo'

const STEPS = [
  {
    id: 'tell-us',
    icon: step1Icon,
    title: 'Tell us what you need',
    detail: 'Type a symptom, a specialist, a test or medicine in your own words',
  },
  {
    id: 'choose',
    icon: step2Icon,
    title: 'Choose a hospital /doctor',
    detail:
      'Compare fees, distance of nearby hospitals & the next available appointment date for a chosen doctor',
  },
  {
    id: 'book',
    icon: step3Icon,
    title: 'Book & Confirm',
    detail: 'Choose who it is for, pick a time and pay via ATM card or mobile money',
  },
  {
    id: 'get-care',
    icon: step4Icon,
    title: 'Get there & get care',
    detail: 'Directions, reminders and your confirmation in one place',
  },
]

export default function MobileHowItWorks() {
  const { open: openWaitlist } = useWaitlist()
  // Every step is collapsed in the design.
  const [openId, setOpenId] = useState(null)
  const [sectionRef, videoRef, shouldLoad] = useInViewVideo()

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative flex w-full flex-col items-start gap-8 bg-white px-6 py-14"
    >
      <img loading="lazy" decoding="async"
        src={background}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover"
      />

      {/* Intro */}
      <Reveal className="relative flex w-full flex-col items-center gap-4">
        <p className="w-full text-center text-[14px] leading-5 font-normal text-black">
          HOW MEDCOR WORKS
        </p>
        {/* 260px keeps the design's two-line break. */}
        <h2 className="font-display w-[280px] text-center text-[28px] leading-9 text-ink-500">
          From search to seen in four easy steps
        </h2>
      </Reveal>

      {/* Walkthrough animation */}
      <div className="relative h-[231.986px] w-full shrink-0 overflow-hidden rounded-[24px] bg-white">
        {/* Plays while the section is on screen, see useInViewVideo. */}
        <video
          ref={videoRef}
          {...(shouldLoad ? { src: '/videos/how-it-works-animation.mp4' } : {})}
          loop
          muted
          playsInline
          preload={shouldLoad ? 'auto' : 'none'}
          className="size-full object-cover"
        />
      </div>

      {/* Steps */}
      <ul className="relative flex w-full flex-col items-start gap-4">
        {STEPS.map((step) => {
          const isOpen = step.id === openId
          return (
            <li
              key={step.id}
              className="w-full pb-4"
              style={{ boxShadow: 'inset 0 -1px 0 0 var(--color-grey-100)' }}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : step.id)}
                  aria-expanded={isOpen}
                  aria-controls={`m-step-${step.id}`}
                  className="flex w-full items-center justify-between gap-3 text-left"
                >
                  <span className="flex min-w-px items-center gap-2">
                    <img loading="lazy" decoding="async"
                      src={step.icon}
                      alt=""
                      aria-hidden="true"
                      width="32"
                      height="32"
                      className="block size-8 shrink-0 object-contain"
                    />
                    <span className="font-display text-[22px] leading-8 whitespace-nowrap text-ink-500">
                      {step.title}
                    </span>
                  </span>
                  <img loading="lazy" decoding="async"
                    src={caretCircleDown}
                    alt=""
                    aria-hidden="true"
                    width="32"
                    height="32"
                    className={`accordion-caret block size-8 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </h3>
              <div
                id={`m-step-${step.id}`}
                className="accordion-panel"
                data-open={isOpen ? 'true' : 'false'}
                aria-hidden={!isOpen}
              >
                <div>
                  <p className="pt-2 text-[14px] leading-5 font-normal text-grey-900">
                    {step.detail}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="relative flex w-full items-start gap-3">
        <Action
          href={linkOr(LINKS.appStore)}
          className="flex h-12 min-w-px flex-1 items-center justify-center rounded-full bg-brand-500 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50"
        >
          Coming Soon
        </Action>
        <Action
          onClick={openWaitlist}
          className="flex h-12 min-w-px flex-1 items-center justify-center rounded-full bg-brand-50 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-900"
        >
          Join the waitlist
        </Action>
      </div>
    </section>
  )
}
