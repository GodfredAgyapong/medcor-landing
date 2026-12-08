import { useState } from 'react'
import MobileNav from './MobileNav'
import BookingField, { FormActions, StepHeader } from '../shared/BookingFields'
import PackageCardMobile from '../shared/PackageCardMobile'
import MobilePackageSheet from './MobilePackageSheet'
import useBookingForm from '../hooks/useBookingForm'

/**
 * Request Booking on a phone, from Booking_Step1-3_Mobile.
 *
 * The package summary sits above the form rather than beside it: 20px below
 * the nav, 342 wide, then 24px to the form, which is a 24px stack of header,
 * fields and actions, and 32px of air underneath.
 *
 * Choosing opens the full list as a sheet over the form, which the blur on
 * the sheet softens. Until something is chosen the card slot holds a prompt,
 * so arriving on the page still shows the step rather than a list.
 */
export default function MobileBookingPage() {
  const form = useBookingForm()
  // The sheet belongs to this page, not to the form state: on desktop the
  // deck is part of the panel and shows from the start, while here it is
  // over the form and only opens when it is asked for.
  const [sheetOpen, setSheetOpen] = useState(false)
  const blockedOnPackage = form.isLast && !form.hasPackage

  const onSubmit = (event) => {
    if (blockedOnPackage) setSheetOpen(true)
    form.submit(event)
  }

  return (
    <div className="relative w-full overflow-x-hidden bg-white">
      <MobileNav />
      <main className="flex w-full flex-col gap-6 px-6 pt-5 pb-8">
        {form.done ? null : form.hasPackage ? (
          <PackageCardMobile pkg={form.selected} onAction={() => setSheetOpen(true)} className="w-full" />
        ) : (
          /* The empty slot. Same shell as the card, so the page does not
             jump when a package lands in it. */
          <div className="flex w-full flex-col gap-3 rounded-[16px] bg-brand-50 p-3">
            <div className="flex w-full flex-col gap-2 rounded-[12px] bg-white p-4">
              <h2 className="w-full text-[16px] leading-6 font-normal text-[#0f1210]">
                No package chosen yet
              </h2>
              <div className="flex w-full items-center justify-between gap-3">
                <p className="text-[14px] leading-5 font-normal text-grey-900">
                  Pick the care your parent needs
                </p>
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  className="font-ui shrink-0 cursor-pointer text-[14px] leading-5 font-medium text-brand-500 underline underline-offset-2"
                >
                  Select Package
                </button>
              </div>
            </div>
          </div>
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
          <form onSubmit={onSubmit} className="flex w-full flex-col gap-6">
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

      {sheetOpen ? (
        <MobilePackageSheet
          packages={form.packages}
          selectedId={form.selected?.id}
          onSelect={(index) => {
            form.chooseDeckPackage(index)
            setSheetOpen(false)
          }}
          onClose={() => setSheetOpen(false)}
        />
      ) : null}
    </div>
  )
}
