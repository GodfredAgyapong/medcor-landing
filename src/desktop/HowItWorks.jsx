import { useState } from 'react'
import background from '../assets/images/how-it-works-background.webp'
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

function Step({ step, isOpen, onToggle }) {
  return (
    <li
      className="w-full pb-4"
      style={{ boxShadow: 'inset 0 -1px 0 0 var(--color-grey-100)' }}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`step-detail-${step.id}`}
          className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
        >
          <span className="flex items-center gap-2">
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
        id={`step-detail-${step.id}`}
        className="accordion-panel"
        data-open={isOpen ? 'true' : 'false'}
        aria-hidden={!isOpen}
      >
        <div>
          <p className="pt-2 pr-10 text-[14px] leading-5 font-normal text-grey-900">
            {step.detail}
          </p>
        </div>
      </div>
    </li>
  )
}

export default function HowItWorks() {
  const { open: openWaitlist } = useWaitlist()
  // Every step is collapsed in the design.
  const [openId, setOpenId] = useState(null)
  const [sectionRef, videoRef, shouldLoad] = useInViewVideo()

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative h-[747px] w-full overflow-hidden bg-white"
    >
      <img loading="lazy" decoding="async"
        src={background}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover"
      />

      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        {/* Intro */}
        <Reveal className="absolute top-[63px] left-1/2 flex w-[783px] -translate-x-1/2 flex-col items-center gap-4">
          <p className="w-full text-center text-[16px] leading-6 font-normal text-black">
            HOW MEDCOR WORKS
          </p>
          <h2 className="font-display w-full text-center text-[36px] leading-[38px] text-ink-500">
            From search to seen in four easy steps
          </h2>
        </Reveal>

        {/* Steps */}
        <div className="absolute top-[calc(50%+23.5px)] left-[98px] flex w-[455px] -translate-y-1/2 flex-col gap-12">
          <ul className="flex w-full flex-col gap-6">
            {STEPS.map((step) => (
              <Step
                key={step.id}
                step={step}
                isOpen={step.id === openId}
                onToggle={() => setOpenId(openId === step.id ? null : step.id)}
              />
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <Action
              href={linkOr(LINKS.appStore)}
              className="flex h-10 items-center justify-center rounded-full bg-brand-500 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50 hover:opacity-90"
            >
              Coming Soon
            </Action>
            <Action
              onClick={openWaitlist}
              className="flex h-10 items-center justify-center rounded-full bg-brand-50 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-900 hover:opacity-90"
            >
              Join the waitlist
            </Action>
          </div>
        </div>

        {/* Walkthrough animation */}
        <div className="absolute top-[213px] left-[625px] h-[485px] w-[715px] overflow-hidden rounded-[32px] bg-white">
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
      </div>
    </section>
  )
}
