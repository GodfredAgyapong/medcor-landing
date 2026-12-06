import NavBar from './NavBar'
import familyPhoto from '../assets/images/family-care.webp'
import BookingField, { FormActions, StepHeader } from '../shared/BookingFields'
import PackageCard from '../shared/PackageCard'
import PackageDeck from '../shared/PackageDeck'
import useBookingForm from '../hooks/useBookingForm'

/**
 * Request Booking, on the 1440x1024 desktop canvas.
 *
 * The wireframes put a 416px column at x=88, centred in the 944px below the
 * nav, and a full-bleed 835px photo panel on the right with the package card
 * centred in it. The photo is blurred so the cards read against it.
 */
export default function BookingPage() {
  const form = useBookingForm()

  return (
    <>
      <NavBar solid />
      <div className="relative h-[944px] w-full bg-white">
        {/* Right panel: the blurred photo, with the package over it. */}
        <div className="absolute top-0 left-[605px] h-[944px] w-[835px] overflow-hidden">
          <img
            src={familyPhoto}
            alt=""
            aria-hidden="true"
            /* scale-110 keeps the blur from fading out at the panel's edges. */
            className="pointer-events-none absolute inset-0 size-full scale-110 object-cover blur-[10px]"
          />

          {form.choosing ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-6">
              <PackageDeck
                packages={form.packages}
                activeIndex={form.deckIndex}
                onActiveChange={form.setDeckIndex}
                onChoose={form.chooseDeckPackage}
              />
              <div className="flex flex-col items-center gap-3">
                <p className="text-[16px] leading-6 font-normal text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                  Swipe to choose a different package
                </p>
                {/* Only two cards show behind the front one, so say how many there are. */}
                <p className="text-[14px] leading-5 font-normal text-white/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                  {form.deckIndex + 1} of {form.packages.length}
                </p>
                <button
                  type="button"
                  onClick={form.closeChooser}
                  className="cursor-pointer text-[14px] leading-5 font-medium text-white underline underline-offset-4 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]"
                >
                  Keep {form.selected.name}
                </button>
              </div>
            </div>
          ) : (
            <PackageCard
              pkg={form.selected}
              onAction={form.openChooser}
              className="absolute top-1/2 left-1/2 w-[418px] -translate-x-1/2 -translate-y-1/2"
            />
          )}
        </div>

        {/* Left column */}
        <div className="absolute top-1/2 left-[88px] w-[416px] -translate-y-1/2">
          {form.done ? (
            <div className="flex w-full flex-col gap-[21px]">
              <p className="w-full text-[16px] leading-6 font-normal text-black">REQUEST SENT</p>
              <p className="font-ui w-full text-[24px] leading-6 font-normal text-black">
                Thanks, we have your request
              </p>
              <p className="w-full text-[16px] leading-6 font-normal text-grey-900">
                The Medcor Concierge Team will be in touch on the number you gave us to confirm
                the appointment for {form.selected.name}.
              </p>
            </div>
          ) : (
            <form onSubmit={form.submit} className="flex w-full flex-col gap-8">
              <StepHeader step={form.current} />

              <div className="flex w-full flex-col gap-6">
                {form.fields.map((field) => (
                  <BookingField
                    key={field.name}
                    field={field}
                    value={form.values[field.name]}
                    onChange={form.setField}
                  />
                ))}
              </div>

              <FormActions
                onBack={form.step > 1 ? form.back : undefined}
                submitLabel={form.isLast ? 'Submit Request' : 'Continue'}
              />
            </form>
          )}
        </div>
      </div>
    </>
  )
}
