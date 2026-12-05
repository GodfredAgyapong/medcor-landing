import Partners from './Partners'
import noBedVisibility from '../assets/images/problem-no-bed-visibility.webp'
import endlessCalls from '../assets/images/problem-endless-calls.webp'
import longWaits from '../assets/images/problem-long-waits.webp'
import careForParents from '../assets/images/problem-care-for-parents.webp'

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
        <img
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

export default function ProblemSection() {
  return (
    <section id="problem" className="w-full overflow-hidden bg-brand-50 pt-[61px] pb-[100px]">
      {/* The partners block is 1476px wide and sits at x=-36, so the first logo
          is clipped at the left edge and the last one ends flush at 1440. */}
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="-ml-[36px] w-[1476px]">
          <Partners />
        </div>
      </div>

      {/* Section intro */}
      <div className="mx-auto mt-[115px] flex w-[783px] flex-col items-center gap-[31px] text-center">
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
      </div>

      {/* Cards — wider than the viewport by design, so they scroll horizontally */}
      <div className="mt-16 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="flex w-max items-start gap-5 px-[100px]">
          {PROBLEMS.map((problem) => (
            <ProblemCard key={problem.title} {...problem} />
          ))}
        </ul>
      </div>
    </section>
  )
}
