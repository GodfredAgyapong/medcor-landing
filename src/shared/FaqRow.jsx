import { Fragment } from 'react'
import caretIcon from '../assets/icons/faq-caret.svg'

/**
 * One FAQ row, shared by the desktop and mobile sections — the design draws
 * the same card at 629px and 342px.
 *
 * Collapsed it is 16 + 24 + 16 = 56px tall; open, the answer sits 32px below
 * the question, as drawn. The panel uses the same 0fr->1fr grid transition as
 * the How It Works accordion, so the height animates without being measured.
 */
export default function FaqRow({ item, isOpen, onToggle, gap = 'gap-4' }) {
  return (
    <li className="w-full rounded-[32px] bg-white ring-1 ring-grey-100 ring-inset">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${item.id}`}
        className={`flex w-full cursor-pointer items-center justify-between ${gap} p-4 text-left`}
      >
        <span className="text-[16px] leading-6 font-normal text-ink-500">{item.question}</span>
        <img
          src={caretIcon}
          alt=""
          aria-hidden="true"
          width="24"
          height="24"
          className={`accordion-caret block size-6 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <div id={`faq-answer-${item.id}`} className="accordion-panel" data-open={isOpen}>
        <div>
          <p className="px-4 pt-4 pb-4 text-[16px] leading-6 font-normal text-grey-900">
            {item.answer.map((part, index) =>
              typeof part === 'string' ? (
                <Fragment key={index}>{part}</Fragment>
              ) : (
                <a
                  key={index}
                  href={part.href}
                  className="text-brand-500 underline underline-offset-2"
                >
                  {part.label}
                </a>
              ),
            )}
          </p>
        </div>
      </div>
    </li>
  )
}
