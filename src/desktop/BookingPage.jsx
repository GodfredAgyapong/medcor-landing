import NavBar from './NavBar'
import familyPhoto from '../assets/images/family-care.webp'
import handSwipe from '../assets/icons/hand-swipe.svg'
import BookingField, { FormActions, StepHeader } from '../shared/BookingFields'
import PackageCard from '../shared/PackageCard'
import PackageDeck from '../shared/PackageDeck'
import useBookingForm from '../hooks/useBookingForm'

/**
 * Request Booking, on the 1440x1024 desktop canvas.
 *
 * The wireframes put a 416px column at x=88, centred in the 944px below the
 * nav, and a full-bleed 835px photo panel on the right. The deck, the hand
 * and the swipe line sit where Wireframe 4 puts them: cards on a shared
 * bottom edge at 719, the hand at 781, the line at 842.
 */
export default function BookingPage() {
  const form = useBookingForm()
  const blockedOnPackage = form.isLast && !form.hasPackage

  return (
    <>
      <NavBar solid />
      <div className="relative h-[944px] w-full bg-white">
        {/* Right panel: the blurred photo, with the packages over it. */}
        <div className="absolute top-0 left-[605px] h-[944px] w-[835px] overflow-hidden">
          <img
            src={familyPhoto}
            alt=""
            aria-hidden="true"
            /* 4.05px is the file's blur; scale-105 keeps it from thinning at the edges. */
            className="pointer-events-none absolute inset-0 size-full scale-105 object-cover blur-[4.05px]"
          />

          {form.choosing || !form.hasPackage ? (
            <>
              <div className="absolute top-[225px] right-0 left-0 h-[494px]">
                <PackageDeck
                  packages={form.packages}
                  activeIndex={form.deckIndex}
                  onActiveChange={form.setDeckIndex}
                  onSelect={form.chooseDeckPackage}
                />
              </div>

              <img
                src={handSwipe}
                alt=""
                aria-hidden="true"
                width="45"
                height="45"
                className="swipe-hand pointer-events-none absolute top-[781px] left-[373px] block size-[45px]"
              />

              <p className="absolute top-[842px] right-0 left-0 text-center text-[18px] leading-6 font-normal text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]">
                Swipe to choose a different package
              </p>

              {/* Only two cards show behind the front one, so say how many there are. */}
              <p className="absolute top-[872px] right-0 left-0 text-center text-[14px] leading-5 font-normal text-white/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]">
                {form.deckIndex + 1} of {form.packages.length}
              </p>

              {form.hasPackage ? (
                <button
                  type="button"
                  onClick={form.closeChooser}
                  className="absolute top-[898px] right-0 left-0 cursor-pointer text-center text-[14px] leading-5 font-medium text-white underline underline-offset-4 drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]"
                >
                  Keep {form.selected.name}
                </button>
              ) : null}
            </>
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

              <div className="flex w-full flex-col gap-3">
                <FormActions
                  onBack={form.step > 1 ? form.back : undefined}
                  submitLabel={form.isLast ? 'Submit Request' : 'Continue'}
                />
                {blockedOnPackage ? (
                  <p
                    role={form.missingPackage ? 'alert' : undefined}
                    className={`w-full text-[14px] leading-5 ${
                      form.missingPackage ? 'font-medium text-[#8c2f23]' : 'font-normal text-grey-900'
                    }`}
                  >
                    Pick a package on the right before sending your request.
                  </p>
                ) : null}
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  )
}
