import MobilePartners from './MobilePartners'
import noBedVisibility from '../assets/images/problem-no-bed-visibility.webp'
import endlessCalls from '../assets/images/problem-endless-calls.webp'
import longWaits from '../assets/images/problem-long-waits.webp'
import careForParents from '../assets/images/problem-care-for-parents.webp'
import Reveal from '../shared/Reveal'

/** Same crops as the desktop design, in a 280x374 window. */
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

export default function MobileProblem() {
  return (
    <section id="problem" className="w-full bg-brand-50 pt-10 pb-12">
      <MobilePartners />

      {/* Section intro */}
      <Reveal className="mt-12 flex w-full flex-col items-center gap-4 px-6">
        <p className="w-full text-center text-[14px] leading-5 font-normal text-black">
          THE PROBLEM
        </p>
        {/* 304px keeps the two-line break the design has. */}
        <h2 className="font-display w-[304px] text-center text-[28px] leading-9 text-ink-500">
          Finding care should not feel like a search party
        </h2>
        <p className="w-full text-center text-[16px] leading-6 font-normal text-ink-500">
          Every day, families in Ghana lose hours on calls, queues and guesswork just to reach the
          care they need.
        </p>
      </Reveal>

      {/* Swipeable cards */}
      <div className="snap-row mt-12 scroll-pl-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="flex w-max items-start gap-4 px-6">
          {PROBLEMS.map(({ title, description, src, frame }) => (
            <li key={title} className="flex w-[280px] shrink-0 flex-col gap-4">
              <div className="relative h-[374px] w-[280px] overflow-hidden rounded-[24px] bg-white">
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
              <div className="flex w-full flex-col gap-2 overflow-hidden">
                <h3 className="text-[18px] leading-6 font-medium text-ink-500">{title}</h3>
                <p className="text-[15px] leading-[22px] font-normal text-grey-900">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
