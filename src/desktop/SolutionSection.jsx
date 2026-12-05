import { useState } from 'react'
import { SOLUTION_CATEGORIES } from '../data/solutionCategories'
import solutionBackground from '../assets/images/solution-background.webp'
import checkBadge from '../assets/icons/check-badge.webp'
import Action from '../shared/Action'
import { LINKS, linkOr } from '../data/links'
import Reveal from '../shared/Reveal'
import LazyVideo from '../shared/LazyVideo'

const GLASS_SHADOW =
  '1.25px 0px 0px 0px #e6e6e6, -1.25px 0px 0px 0px #e6e6e6, 0px 8px 15px 0px rgba(0,0,0,0.02)'

function CategoryTab({ category, isActive, onSelect }) {
  return (
    <button
      type="button"
      role="tab"
      id={`solution-tab-${category.id}`}
      aria-selected={isActive}
      aria-controls={`solution-panel-${category.id}`}
      onClick={onSelect}
      className={`relative flex h-12 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full px-5 py-3 backdrop-blur-[6px] transition-colors ${
        isActive ? 'bg-brand-500 text-brand-50' : 'bg-white/94 text-ink-500 hover:bg-white'
      }`}
      style={{ boxShadow: GLASS_SHADOW }}
    >
      {/* The icon artwork is masked so it can take the colour of either state. */}
      <span aria-hidden="true" className={`care-icon care-icon-${category.id}`} />
      <span className="text-[16px] leading-6 font-medium whitespace-nowrap">{category.tab}</span>
    </button>
  )
}

function CategoryPanel({ category }) {
  return (
    <div
      role="tabpanel"
      id={`solution-panel-${category.id}`}
      aria-labelledby={`solution-tab-${category.id}`}
      className="relative h-[660px] w-[1150px] overflow-hidden rounded-[32px] bg-white"
    >
      <div className="absolute top-1/2 left-14 flex w-[528px] -translate-y-1/2 flex-col gap-8">
        <div key={category.id} className="panel-swap flex w-full flex-col gap-8">
          <div className="flex w-full flex-col gap-8">
          <div className="flex w-[528px] flex-col gap-8 text-ink-500">
            <p className="text-[16px] leading-6 font-medium">{category.eyebrow}</p>
            <h3 className="font-display text-[36px] leading-[48px]">{category.heading}</h3>
          </div>

          <ul className="flex w-[528px] flex-col gap-2.5 py-2.5">
            {category.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-[7px]">
                <img loading="lazy" decoding="async"
                  src={checkBadge}
                  alt=""
                  aria-hidden="true"
                  width="24"
                  height="24"
                  className="block size-6 shrink-0 object-contain"
                />
                <span className="text-[16px] leading-6 font-normal text-grey-900">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <Action
          href={linkOr(LINKS.webApp)}
          className="flex h-10 w-fit items-center justify-center rounded-full bg-brand-500 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50 hover:opacity-90"
        >
            {category.cta}
          </Action>
        </div>
      </div>

      {/*
        Media slot. The panel is a little smaller than the 1228x729 in the
        design, so this is sized and placed to keep the same proportions: 75px
        from the right edge and vertically centred, clear of the 528px copy
        column that ends at x=584.
      */}
      <div className="absolute top-[95px] left-[605px] size-[470px]">
        {category.media ? (
          <LazyVideo
            key={category.media}
            src={category.media}
            autoPlay
            loop
            className="size-full object-contain"
          />
        ) : null}
      </div>
    </div>
  )
}

export default function SolutionSection() {
  const [activeId, setActiveId] = useState(SOLUTION_CATEGORIES[0].id)
  const active = SOLUTION_CATEGORIES.find((category) => category.id === activeId)

  return (
    <section id="services" className="relative w-full overflow-hidden">
      <img loading="lazy" decoding="async"
        src={solutionBackground}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover"
      />

      <div className="relative flex flex-col items-center pt-[68px] pb-[154px]">
        {/* Intro */}
        <Reveal className="flex w-[836px] flex-col items-center gap-6 text-center">
          <p className="w-full text-[16px] leading-6 font-normal text-black">THE SOLUTION</p>
          <div className="flex w-full flex-col items-center gap-4">
            <h2 className="font-display w-full text-[36px] leading-[48px] text-[#031a00]">
              One place for your whole health journey
            </h2>
            <p className="w-[531px] text-[16px] leading-6 font-normal text-[#002d2a]">
              Every day, families in Ghana lose hours on calls, queues and guesswork just to reach
              the care they need.
            </p>
          </div>
        </Reveal>

        {/* Category switcher */}
        <div role="tablist" aria-label="Care categories" className="mt-16 flex gap-2.5 p-2.5">
          {SOLUTION_CATEGORIES.map((category) => (
            <CategoryTab
              key={category.id}
              category={category}
              isActive={category.id === activeId}
              onSelect={() => setActiveId(category.id)}
            />
          ))}
        </div>

        {/* Panel — only the active one renders, so its copy can crossfade */}
        <div className="mt-4">
          <CategoryPanel category={active} />
        </div>
      </div>
    </section>
  )
}
