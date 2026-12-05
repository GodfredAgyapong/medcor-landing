import { useState } from 'react'
import { SOLUTION_CATEGORIES } from '../data/solutionCategories'
import background from '../assets/images/solution-background-mobile.webp'
import checkBadge from '../assets/icons/check-badge.webp'
import Action from '../shared/Action'
import { LINKS, linkOr } from '../data/links'
import Reveal from '../shared/Reveal'
import LazyVideo from '../shared/LazyVideo'

const GLASS_SHADOW =
  '1.25px 0px 0px 0px #e6e6e6, -1.25px 0px 0px 0px #e6e6e6, 0px 8px 15px 0px rgba(0,0,0,0.02)'

export default function MobileSolution() {
  const [activeId, setActiveId] = useState(SOLUTION_CATEGORIES[0].id)
  const active = SOLUTION_CATEGORIES.find((c) => c.id === activeId)

  return (
    <section id="services" className="relative flex w-full flex-col items-center gap-8 py-14">
      <img loading="lazy" decoding="async"
        src={background}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover"
      />

      {/* Intro */}
      <Reveal className="relative flex w-full flex-col items-center gap-4 px-6">
        <p className="w-full text-center text-[14px] leading-5 font-normal text-black">
          THE SOLUTION
        </p>
        {/* 272px keeps the design's two-line break. */}
        <h2 className="font-display w-[272px] text-center text-[28px] leading-9 text-[#031a00]">
          One place for your whole health journey
        </h2>
        <p className="w-full text-center text-[16px] leading-6 font-normal text-[#002d2a]">
          Every day, families in Ghana lose hours on calls, queues and guesswork just to reach the
          care they need.
        </p>
      </Reveal>

      {/* Swipeable category pills */}
      <div
        role="tablist"
        aria-label="Care categories"
        className="relative flex w-full gap-2 overflow-x-auto px-6 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SOLUTION_CATEGORIES.map((category) => {
          const isActive = category.id === activeId
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={`m-tab-${category.id}`}
              aria-selected={isActive}
              aria-controls={`m-panel-${category.id}`}
              onClick={() => setActiveId(category.id)}
              className={`flex h-12 shrink-0 items-center justify-center gap-1 rounded-full px-5 py-3 backdrop-blur-[6px] ${
                isActive ? 'bg-brand-500 text-brand-50' : 'bg-white/94 text-ink-500'
              }`}
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <span aria-hidden="true" className={`care-icon care-icon-${category.id}`} />
              <span className="text-[16px] leading-6 font-medium whitespace-nowrap">
                {category.tab}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active panel */}
      <div
        role="tabpanel"
        id={`m-panel-${active.id}`}
        aria-labelledby={`m-tab-${active.id}`}
        className="relative -mt-4 flex w-[calc(100%-48px)] flex-col items-start overflow-hidden rounded-[24px] bg-white"
      >
        <div className="aspect-square w-full shrink-0">
          {active.media ? (
            <LazyVideo
              key={active.media}
              src={active.media}
              autoPlay
              loop
              className="size-full object-cover"
            />
          ) : null}
        </div>

        <div key={active.id} className="panel-swap flex w-full flex-col items-start gap-5 overflow-hidden px-5 py-6">
          <p className="w-full text-[14px] leading-5 font-medium text-ink-500">{active.eyebrow}</p>
          <h3 className="font-display text-[20px] leading-[26.667px] text-ink-500">
            {active.heading}
          </h3>

          <ul className="flex w-full flex-col items-start gap-3">
            {active.benefits.map((benefit) => (
              <li key={benefit} className="flex w-full items-start gap-2">
                <img loading="lazy" decoding="async"
                  src={checkBadge}
                  alt=""
                  aria-hidden="true"
                  width="20"
                  height="20"
                  className="block size-5 shrink-0 object-contain"
                />
                <span className="flex-1 text-[15px] leading-[22px] font-normal text-grey-900">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>

          <Action
            href={linkOr(LINKS.webApp)}
            className="flex h-12 w-full items-center justify-center rounded-full bg-brand-500 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50"
          >
            {active.cta}
          </Action>
        </div>
      </div>
    </section>
  )
}
