import NavBar from './NavBar'
import familyPhoto from '../assets/images/family-care.webp'
import BookingField, { FormActions, StepHeader } from '../shared/BookingFields'
import PackageCard from '../shared/PackageCard'
import useBookingForm from '../hooks/useBookingForm'
import { BOOKING_PACKAGES } from '../data/booking'

/**
 * Request Booking, on the 1440x1024 desktop canvas.
 *
 * The wireframes put a 416px column at x=88, centred in the 944px below the
 * nav, and a full-bleed 835px photo panel on the right with the package card
 * centred in it.
 */
export default function BookingPage() {
  const { current, fields, values, setField, back, submit, done, isLast, step } = useBookingForm()
  const pkg = BOOKING_PACKAGES[0]

  return (
    <>
      <NavBar solid />
      <div className="relative h-[944px] w-full bg-white">
        {/* Right panel: photo, with the package centred over it. */}
        <div className="absolute top-0 left-[605px] h-[944px] w-[835px] overflow-hidden">
          <img
            src={familyPhoto}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full object-cover"
          />
          <PackageCard
            pkg={pkg}
            className="absolute top-1/2 left-1/2 w-[418px] -translate-x-1/2 -translate-y-1/2"
            onChange={BOOKING_PACKAGES.length > 1 ? () => {} : undefined}
          />
        </div>

        {/* Left column */}
        <div className="absolute top-1/2 left-[88px] w-[416px] -translate-y-1/2">
          {done ? (
            <div className="flex w-full flex-col gap-[21px]">
              <p className="w-full text-[16px] leading-6 font-normal text-black">REQUEST SENT</p>
              <p className="font-ui w-full text-[24px] leading-6 font-normal text-black">
                Thanks, we have your request
              </p>
              <p className="w-full text-[16px] leading-6 font-normal text-grey-900">
                The Medcor Concierge Team will be in touch on the number you gave us to confirm
                the appointment.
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
        </div>
      </div>
    </>
  )
}
