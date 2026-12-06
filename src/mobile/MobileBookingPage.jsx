import MobileNav from './MobileNav'
import BookingField, { FormActions, StepHeader } from '../shared/BookingFields'
import PackageCard from '../shared/PackageCard'
import useBookingForm from '../hooks/useBookingForm'
import { BOOKING_PACKAGES } from '../data/booking'

/**
 * Request Booking on a phone.
 *
 * The file only draws this flow at 1440, so this is an adaptation rather than
 * a match: the same form and the same package card, stacked, at the 24px
 * gutter the rest of the mobile site uses. The photo panel is left out — it
 * is decorative, and on a phone it would push the form off the first screen.
 */
export default function MobileBookingPage() {
  const { current, fields, values, setField, back, submit, done, isLast, step } = useBookingForm()
  const pkg = BOOKING_PACKAGES[0]

  return (
    <div className="relative w-full overflow-x-hidden bg-white">
      <MobileNav />
      <main className="flex w-full flex-col gap-10 px-6 pt-10 pb-14">
        {done ? (
          <div className="flex w-full flex-col gap-[21px]">
            <p className="w-full text-[14px] leading-5 font-normal text-black">REQUEST SENT</p>
            <p className="font-ui w-full text-[22px] leading-7 font-normal text-black">
              Thanks, we have your request
            </p>
            <p className="w-full text-[16px] leading-6 font-normal text-grey-900">
              The Medcor Concierge Team will be in touch on the number you gave us to confirm the
              appointment.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="flex w-full flex-col gap-8">
            <StepHeader step={current} />

            <div className="flex w-full flex-col gap-6">
              {fields.map((field) => (
                <BookingField
                  key={field.name}
                  field={field}
                  value={values[field.name]}
                  onChange={setField}
                />
              ))}
            </div>

            <FormActions
              onBack={step > 1 ? back : undefined}
              submitLabel={isLast ? 'Submit Request' : 'Continue'}
            />
          </form>
        )}

        <PackageCard
          pkg={pkg}
          className="w-full"
          onChange={BOOKING_PACKAGES.length > 1 ? () => {} : undefined}
        />
      </main>
    </div>
  )
}
