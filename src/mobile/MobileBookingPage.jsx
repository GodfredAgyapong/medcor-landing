import MobileNav from './MobileNav'
import handSwipe from '../assets/icons/hand-swipe.svg'
import BookingField, { FormActions, StepHeader } from '../shared/BookingFields'
import PackageCard from '../shared/PackageCard'
import useBookingForm from '../hooks/useBookingForm'

/**
 * Request Booking on a phone.
 *
 * The file only draws this flow at 1440, so this is an adaptation rather than
 * a match: the same form and the same cards, stacked, at the 24px gutter the
 * rest of the mobile site uses. The photo panel is left out — it is
 * decorative, and on a phone it would push the form off the first screen.
 *
 * Choosing is a scroll-snap row rather than the desktop fan, which is what a
 * thumb expects; it stands in until the mobile workflow for the deck arrives.
 */
export default function MobileBookingPage() {
  const form = useBookingForm()
  const blockedOnPackage = form.isLast && !form.hasPackage

  return (
    <div className="relative w-full overflow-x-hidden bg-white">
      <MobileNav />
      <main className="flex w-full flex-col gap-10 px-6 pt-10 pb-14">
        {form.done ? (
          <div className="flex w-full flex-col gap-[21px]">
            <p className="w-full text-[14px] leading-5 font-normal text-black">REQUEST SENT</p>
            <p className="font-ui w-full text-[22px] leading-7 font-normal text-black">
              Thanks, we have your request
            </p>
            <p className="w-full text-[16px] leading-6 font-normal text-grey-900">
              The Medcor Concierge Team will be in touch on the number you gave us to confirm the
              appointment for {form.selected.name}.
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
                  Pick a package below before sending your request.
                </p>
              ) : null}
            </div>
          </form>
        )}

        {form.done ? null : form.choosing ? (
          <div className="flex w-full flex-col gap-4">
            <div className="flex items-center gap-2">
              <img
                src={handSwipe}
                alt=""
                aria-hidden="true"
                width="28"
                height="28"
                className="swipe-hand block size-7 shrink-0"
              />
              <p className="text-[16px] leading-6 font-normal text-ink-500">
                Swipe to choose a different package
              </p>
            </div>

            <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {form.packages.map((pkg, index) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  tall
                  actionLabel="Select Package"
                  onAction={() => form.chooseDeckPackage(index)}
                  className="w-[300px] shrink-0 snap-center"
                />
              ))}
            </div>

            {form.hasPackage ? (
              <button
                type="button"
                onClick={form.closeChooser}
                className="cursor-pointer self-start text-[14px] leading-5 font-medium text-brand-500 underline underline-offset-4"
              >
                Keep {form.selected.name}
              </button>
            ) : null}
          </div>
        ) : (
          <PackageCard pkg={form.selected} className="w-full" onAction={form.openChooser} />
        )}
      </main>
    </div>
  )
}
