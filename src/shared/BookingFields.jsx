import chevronDown from '../assets/icons/chevron-down.svg'
import calendarIcon from '../assets/icons/calendar.svg'
import flagUsa from '../assets/icons/flag-usa.webp'
import { COUNTRIES } from '../data/booking'

/* The input shell every control in the wireframes shares. */
const SHELL =
  'w-full rounded-[16px] border border-grey-100 bg-white px-4 text-[16px] leading-6 text-ink-500 ' +
  'outline-none placeholder:text-[#6b716d] focus-visible:border-brand-500'

const LABEL = 'w-full text-[16px] leading-6 font-medium text-[#494d4a]'

const CHEVRON = (
  <img
    src={chevronDown}
    alt=""
    aria-hidden="true"
    width="24"
    height="24"
    className="pointer-events-none absolute top-1/2 right-4 block size-6 -translate-y-1/2"
  />
)

/** One labelled control. `field` comes straight from BOOKING_FIELDS. */
export default function BookingField({ field, value, onChange }) {
  const id = `booking-${field.name}`
  const set = (next) => onChange(field.name, next)

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className={LABEL}>
        {field.label}
      </label>

      {field.type === 'textarea' ? (
        <textarea
          id={id}
          name={field.name}
          value={value}
          onChange={(event) => set(event.target.value)}
          placeholder={field.placeholder}
          className={`${SHELL} h-[168px] resize-none py-4`}
        />
      ) : field.type === 'select' ? (
        <div className="relative w-full">
          <select
            id={id}
            name={field.name}
            value={value}
            onChange={(event) => set(event.target.value)}
            className={`${SHELL} h-[58px] cursor-pointer appearance-none pr-12 font-medium text-[#494d4a]`}
          >
            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {CHEVRON}
        </div>
      ) : field.type === 'country' ? (
        <div className="relative w-full">
          {value === 'USA' ? (
            <img
              src={flagUsa}
              alt=""
              aria-hidden="true"
              width="19"
              height="19"
              className="pointer-events-none absolute top-1/2 left-4 block size-[19px] -translate-y-1/2 rounded-full object-cover"
            />
          ) : null}
          <select
            id={id}
            name={field.name}
            value={value}
            onChange={(event) => set(event.target.value)}
            className={`${SHELL} h-[68px] cursor-pointer appearance-none pr-12 font-medium text-grey-900 ${
              value === 'USA' ? 'pl-[43px]' : ''
            }`}
          >
            {COUNTRIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {CHEVRON}
        </div>
      ) : field.type === 'phone' ? (
        <div className="flex h-[58px] w-full items-center gap-3 rounded-[16px] border border-grey-100 bg-white px-4 focus-within:border-brand-500">
          <span className="text-[16px] leading-6 font-medium whitespace-nowrap text-[#494d4a]">
            {field.prefix}
          </span>
          <span aria-hidden="true" className="block h-6 w-px shrink-0 bg-[#d5dad6]" />
          <input
            id={id}
            name={field.name}
            type="tel"
            value={value}
            required={field.required}
            onChange={(event) => set(event.target.value)}
            className="h-full min-w-px flex-1 bg-transparent text-[16px] leading-6 text-ink-500 outline-none placeholder:text-[#6b716d]"
          />
        </div>
      ) : field.type === 'date' ? (
        <div className="relative w-full">
          <input
            id={id}
            name={field.name}
            type="date"
            value={value}
            onChange={(event) => set(event.target.value)}
            className={`${SHELL} h-[58px] pr-12 [&::-webkit-calendar-picker-indicator]:opacity-0`}
          />
          <img
            src={calendarIcon}
            alt=""
            aria-hidden="true"
            width="24"
            height="24"
            className="pointer-events-none absolute top-1/2 right-4 block size-6 -translate-y-1/2"
          />
        </div>
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type}
          value={value}
          onChange={(event) => set(event.target.value)}
          required={field.required}
          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
          className={`${SHELL} h-[58px]`}
        />
      )}
    </div>
  )
}

/**
 * "STEP 2 of 3" over "Your parent's details". The two lines sit 21px apart
 * on the desktop canvas and 8px apart on a phone.
 */
export function StepHeader({ step, compact = false }) {
  return (
    <div className={`flex w-full flex-col ${compact ? 'gap-2' : 'gap-[21px]'}`}>
      <p className="w-full text-[16px] leading-6 font-normal text-black">{step.label}</p>
      <p className="font-ui w-full text-[24px] leading-6 font-normal text-black">{step.title}</p>
    </div>
  )
}

const BUTTON =
  'flex h-12 cursor-pointer items-center justify-center rounded-[100px] text-[16px] leading-6 ' +
  'font-normal transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2'

/**
 * Back sits at a fixed width and the primary takes the rest, as drawn:
 * 128px and a 16px gap on desktop, 104px and 12px on a phone.
 */
export function FormActions({ onBack, submitLabel, compact = false }) {
  return (
    <div className={`flex w-full items-start ${compact ? 'gap-3' : 'gap-4'}`}>
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className={`${BUTTON} ${
            compact ? 'w-[104px]' : 'w-32'
          } shrink-0 bg-brand-50 text-brand-500 outline-brand-500`}
        >
          Back
        </button>
      ) : null}
      <button type="submit" className={`${BUTTON} min-w-px flex-1 bg-brand-500 text-brand-50 outline-brand-500`}>
        {submitLabel}
      </button>
    </div>
  )
}
