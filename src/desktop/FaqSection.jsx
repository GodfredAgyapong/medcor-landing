import { useState } from 'react'
import receptionist from '../assets/images/receptionist.webp'
import squiggleArrow from '../assets/icons/squiggle-arrow.svg'
import caretIcon from '../assets/icons/faq-caret.svg'
import Action from '../shared/Action'
import { LINKS, telHref } from '../data/links'
import Reveal from '../shared/Reveal'

/**
 * The Figma file only specifies the collapsed rows — no answer copy exists for
 * any question yet. Fill `answer` in here and the row becomes expandable; a
 * row with a null answer renders exactly as designed, as a static row.
 */
const QUESTIONS = [
  { id: 'free', question: 'Is Medcor free to use ?', answer: null },
  { id: 'hospitals', question: 'Which hospitals are on Medcor?', answer: null },
  { id: 'privacy', question: 'Is my health information safe?', answer: null },
  { id: 'account', question: 'Do I need an account to access  Medcor’s services?', answer: null },
]

function FaqRow({ item, isOpen, onToggle }) {
  const expandable = Boolean(item.answer)

  return (
    <li className="w-full rounded-[32px] ring-1 ring-grey-100 ring-inset">
      <button
        type="button"
        onClick={expandable ? onToggle : undefined}
        aria-expanded={expandable ? isOpen : undefined}
        aria-controls={expandable ? `faq-answer-${item.id}` : undefined}
        disabled={!expandable}
        className="flex w-full items-center justify-between gap-4 p-4 text-left disabled:cursor-default"
      >
        <span className="text-[16px] leading-6 font-normal text-ink-500">{item.question}</span>
        <img loading="lazy" decoding="async"
          src={caretIcon}
          alt=""
          aria-hidden="true"
          width="24"
          height="24"
          className={`block size-6 shrink-0 transition-transform duration-200 ${
            isOpen && expandable ? 'rotate-180' : ''
          }`}
        />
      </button>
      {expandable && isOpen ? (
        <div
          id={`faq-answer-${item.id}`}
          className="px-4 pb-4 text-[16px] leading-6 font-normal text-grey-900"
        >
          {item.answer}
        </div>
      ) : null}
    </li>
  )
}

export default function FaqSection() {
  const [openId, setOpenId] = useState(null)

  return (
    <section id="faq" className="relative mt-[4px] h-[610px] w-full overflow-hidden bg-white">
      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        {/* Intro + concierge prompt */}
        <div className="absolute top-[66px] left-[98px] flex w-[507px] flex-col gap-16">
          <Reveal className="flex w-full flex-col gap-2">
            <p className="w-full text-[16px] leading-6 font-normal text-ink-500">FAQ</p>
            <div className="flex w-full flex-col">
              <h2 className="font-display w-full text-[36px] leading-[48px] text-ink-500">
                Questions, answered
              </h2>
              <p className="w-full text-[16px] leading-6 font-normal text-grey-900">
                Still unsure? Our team and the AMTC concierge are here to help.
              </p>
            </div>
          </Reveal>

          <div className="relative h-[264px] w-[303px]">
            <div className="absolute top-0 left-0 h-[152px] w-[148px] overflow-hidden">
              <img loading="lazy" decoding="async"
                src={receptionist}
                alt="A Medcor concierge at a reception desk"
                className="absolute top-[-16.11%] left-[-16.55%] h-[135.61%] w-[139.11%] max-w-none"
              />
            </div>

            <p className="absolute top-[165px] left-[9px] w-[130px] font-['Finger_Paint',cursive] text-[10px] leading-5 text-grey-900">
              Incase your questions have not been answered
            </p>

            <img loading="lazy" decoding="async"
              src={squiggleArrow}
              alt=""
              aria-hidden="true"
              className="absolute top-[122px] left-[148px] h-[99px] w-[113px] rotate-90"
            />

            <Action
              href={telHref(LINKS.phone)}
              className="absolute top-[224px] left-[202px] flex h-10 w-[101px] items-center justify-center rounded-full bg-brand-500 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50 hover:opacity-90"
            >
              Call Us
            </Action>
          </div>
        </div>

        {/* Questions */}
        <ul className="absolute top-[98px] left-[709px] flex w-[629px] flex-col gap-8 pb-2.5">
          {QUESTIONS.map((item) => (
            <FaqRow
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
