import MobileNav from './MobileNav'
import BookingField, { FormActions, StepHeader } from '../shared/BookingFields'
import PackageCardMobile from '../shared/PackageCardMobile'
import useBookingForm from '../hooks/useBookingForm'

/**
 * Request Booking on a phone, from Booking_Step1-3_Mobile.
 *
 * The package summary sits above the form rather than beside it: 20px below
 * the nav, 342 wide, then 24px to the form, which is a 24px stack of header,
 * fields and actions, and 32px of air underneath.
 *
 * The one piece the file does not draw is what "Change Package" opens, so
 * that is a snap row of the same summary cards — swipeable with a thumb,
 * which is how the deck was described.
 */
export default function MobileBookingPage() {
  const form = useBookingForm()
  const blockedOnPackage = form.isLast && !form.hasPackage

  return (
    <div className="relative w-full overflow-x-hidden bg-white">
      <MobileNav />
      <main className="flex w-full flex-col gap-6 px-6 pt-5 pb-8">
        {form.done ? null : form.choosing ? (
          <div className="flex w-full flex-col gap-3">
            <p className="text-[14px] leading-5 font-normal text-grey-900">
              Swipe to choose a package
            </p>
            <div className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {form.packages.map((pkg, index) => (
                <PackageCardMobile
                  key={pkg.id}
                  pkg={pkg}
                  actionLabel="Select Package"
                  onAction={() => form.chooseDeckPackage(index)}
                  className="w-[318px] shrink-0 snap-center"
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
          <PackageCardMobile pkg={form.selected} onAction={form.openChooser} className="w-full" />
        )}

        {form.done ? (
          <div className="flex w-full flex-col gap-2">
            <p className="w-full text-[16px] leading-6 font-normal text-black">REQUEST SENT</p>
            <p className="font-ui w-full text-[24px] leading-6 font-normal text-black">
              Thanks, we have your request
            </p>
            <p className="w-full pt-2 text-[16px] leading-6 font-normal text-grey-900">
              The Medcor Concierge Team will be in touch on the number you gave us to confirm the
              appointment for {form.selected.name}.
            </p>
          </div>
        ) : (
          <form onSubmit={form.submit} className="flex w-full flex-col gap-6">
            <StepHeader step={form.current} compact />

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
                compact
              />
              {blockedOnPackage ? (
                <p
                  role={form.missingPackage ? 'alert' : undefined}
                  className={`w-full text-[14px] leading-5 ${
                    form.missingPackage ? 'font-medium text-[#8c2f23]' : 'font-normal text-grey-900'
                  }`}
                >
                  Pick a package above before sending your request.
                </p>
              ) : null}
            </div>
          </form>
        )}
      </main>
    </div>
  )
}
