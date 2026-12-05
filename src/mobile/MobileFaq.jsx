import { useState } from 'react'
import receptionist from '../assets/images/receptionist.webp'
import squiggleArrow from '../assets/icons/squiggle-arrow.svg'
import caretIcon from '../assets/icons/faq-caret.svg'
import Action from '../shared/Action'
import { LINKS, telHref } from '../data/links'
import Reveal from '../shared/Reveal'

/** No answer copy exists in the Figma file yet; fill `answer` to make a row expandable. */
const QUESTIONS = [
  { id: 'free', question: 'Is Medcor free to use ?', answer: null },
  { id: 'hospitals', question: 'Which hospitals are on Medcor?', answer: null },
  { id: 'privacy', question: 'Is my health information safe?', answer: null },
  { id: 'account', question: 'Do I need an account to access  Medcor’s services?', answer: null },
]

export default function MobileFaq() {
  const [openId, setOpenId] = useState(null)

  return (
    <section id="faq" className="flex w-full flex-col items-start bg-white px-6 pt-14 pb-14">
      <Reveal className="flex w-full flex-col items-start">
        <p className="w-full text-[14px] leading-5 font-normal text-ink-500">FAQ</p>
        <h2 className="font-display mt-2 w-[304px] text-[32px] leading-[42.667px] text-ink-500">
          Questions, answered
        </h2>
        <p className="mt-2 w-full text-[16px] leading-6 font-normal text-grey-900">
          Still unsure? Our team and the AMTC concierge are here to help.
        </p>
      </Reveal>

      <ul className="mt-8 flex w-full flex-col gap-3">
        {QUESTIONS.map((item) => {
          const expandable = Boolean(item.answer)
          const isOpen = openId === item.id
          return (
            <li key={item.id} className="w-full rounded-[32px] ring-1 ring-grey-100 ring-inset">
              <button
                type="button"
                onClick={expandable ? () => setOpenId(isOpen ? null : item.id) : undefined}
                aria-expanded={expandable ? isOpen : undefined}
                disabled={!expandable}
                className="flex w-full items-center justify-between gap-3 p-4 text-left disabled:cursor-default"
              >
                <span className="text-[16px] leading-6 font-normal text-ink-500">
                  {item.question}
                </span>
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
                <div className="px-4 pb-4 text-[16px] leading-6 font-normal text-grey-900">
                  {item.answer}
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>

      {/* Concierge prompt */}
      <div className="relative mt-8 h-[264px] w-[303px]">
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
          className="absolute top-[224px] left-[202px] flex h-10 w-[101px] items-center justify-center rounded-full bg-brand-500 p-4 font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-50"
        >
          Call Us
        </Action>
      </div>
    </section>
  )
}
