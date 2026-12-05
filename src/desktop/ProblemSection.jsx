import { useCallback, useEffect, useRef, useState } from 'react'
import Partners from './Partners'
import noBedVisibility from '../assets/images/problem-no-bed-visibility.webp'
import endlessCalls from '../assets/images/problem-endless-calls.webp'
import longWaits from '../assets/images/problem-long-waits.webp'
import careForParents from '../assets/images/problem-care-for-parents.webp'
import Reveal from '../shared/Reveal'

/**
 * Each illustration is a 400x374 rounded window onto a larger photo.
 * `frame` holds the exact crop geometry from the Figma design.
 */
const PROBLEMS = [
  {
    title: 'No visibility on open beds',
    description: 'Families are forced to call multiple hospitals just to find available space.',
    src: noBedVisibility,
    frame: { left: -27, top: -119, width: 434, height: 647 },
  },
  {
    title: 'Reaching the right specialist',
    description:
      'Booking an appointment means endless calls, hidden fees, and guessing who is actually free',
    src: endlessCalls,
    frame: { left: -18, top: -28, width: 419, height: 629 },
  },
  {
    title: 'Long waits for tests and medicines',
    description:
      'Patients face long queues and wasted trips just to check if tests or meds are in stock',
    src: longWaits,
    frame: { left: -102, top: -44, width: 626, height: 469 },
  },
  {
    title: 'Care for someone far away',
    description:
      'Managing a loved one’s health from afar is stressful, as it often requires your physical presence.',
    src: careForParents,
    frame: { left: 0, top: -117, width: 418, height: 626 },
  },
]

function ProblemCard({ title, description, src, frame }) {
  return (
    <li className="flex w-[400px] shrink-0 flex-col gap-4">
      <div className="relative h-[374px] w-full overflow-hidden rounded-[32px] bg-white">
        <img loading="lazy" decoding="async"
          src={src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute max-w-none object-cover"
          style={{
            left: frame.left,
            top: frame.top,
            width: frame.width,
            height: frame.height,
          }}
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-[18px] leading-6 font-medium text-ink-500">{title}</h3>
        <p className="text-[16px] leading-6 font-normal text-grey-900">{description}</p>
      </div>
    </li>
  )
}

const CARD_STEP = 420 // 400px card + 20px gap

function ArrowButton({ side, disabled, onClick }) {
  const isLeft = side === 'left'
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isLeft ? 'Previous problems' : 'More problems'}
      className={`absolute top-[187px] z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ink-500 shadow-[0_8px_20px_rgba(0,0,0,0.10)] backdrop-blur-[6px] transition-opacity duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-0 ${
        isLeft ? 'left-[36px]' : 'right-[36px]'
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d={isLeft ? 'M12.5 4 6.5 10l6 6' : 'M7.5 4l6 6-6 6'}
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

export default function ProblemSection() {
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const updateArrows = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setAtStart(el.scrollLeft <= 1)
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 1)
  }, [])

  useEffect(updateArrows, [updateArrows])

  const step = (direction) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: direction * CARD_STEP, behavior: 'smooth' })
  }

  return (
    <section id="problem" className="w-full overflow-hidden bg-brand-50 pt-[61px] pb-[100px]">
      <Partners />

      {/* Section intro */}
      <Reveal className="mx-auto mt-[115px] flex w-[783px] flex-col items-center gap-[31px] text-center">
        <p className="text-[16px] leading-6 font-normal text-black">THE PROBLEM</p>
        <div className="flex w-full flex-col items-center gap-4 text-ink-500">
          <h2 className="font-display w-full text-[36px] leading-[38px]">
            Finding care should not feel like a search party
          </h2>
          <p className="w-[531px] text-[16px] leading-6 font-normal">
            Every day, families in Ghana lose hours on calls, queues and guesswork just to reach the
            care they need.
          </p>
        </div>
      </Reveal>

      {/* Cards — wider than the viewport by design, so they snap-scroll */}
      <div className="relative mt-16">
        <div
          ref={trackRef}
          onScroll={updateArrows}
          className="snap-row scroll-pl-[100px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex w-max items-start gap-5 px-[100px]">
            {PROBLEMS.map((problem) => (
              <ProblemCard key={problem.title} {...problem} />
            ))}
          </ul>
        </div>

        {/* Controls sit over the artwork so the section height is unchanged. */}
        <ArrowButton side="left" disabled={atStart} onClick={() => step(-1)} />
        <ArrowButton side="right" disabled={atEnd} onClick={() => step(1)} />
      </div>
    </section>
  )
}
