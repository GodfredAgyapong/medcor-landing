import { useCallback, useMemo, useState } from 'react'
import {
  BOOKING_FIELDS,
  BOOKING_FIELD_NAMES,
  BOOKING_PACKAGES,
  BOOKING_STEPS,
} from '../data/booking'

const emptyValues = () =>
  Object.fromEntries(BOOKING_FIELD_NAMES.map((name) => [name, name === 'country' ? 'USA' : '']))

/**
 * The three-step booking form: which step is showing, which package is
 * chosen, what has been typed, and whether it has been sent.
 *
 * Values are kept for every step at once, so stepping back and forward does
 * not lose anything already typed. The chosen package travels with them, so
 * whatever endpoint this is wired to receives the request and the package in
 * one piece.
 */
export default function useBookingForm() {
  const [step, setStep] = useState(1)
  const [values, setValues] = useState(emptyValues)
  const [done, setDone] = useState(false)

  const [packageIndex, setPackageIndex] = useState(0)
  // The deck is open while the reader is picking.
  const [choosing, setChoosing] = useState(false)
  // Where the deck started, so cancelling puts it back.
  const [deckIndex, setDeckIndex] = useState(0)

  const setField = useCallback((name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
  }, [])

  const back = useCallback(() => {
    setStep((current) => Math.max(1, current - 1))
  }, [])

  const openChooser = useCallback(() => {
    setDeckIndex(packageIndex)
    setChoosing(true)
  }, [packageIndex])

  const chooseDeckPackage = useCallback(() => {
    setPackageIndex(deckIndex)
    setChoosing(false)
  }, [deckIndex])

  const submit = useCallback(
    (event) => {
      event.preventDefault()
      if (step < BOOKING_STEPS.length) {
        setStep(step + 1)
        return
      }
      // TODO: send { ...values, packageId } to the booking endpoint. Nothing
      // leaves the browser yet, and these answers include health information
      // about a named third party, so wire this up deliberately.
      setDone(true)
    },
    [step],
  )

  const fields = useMemo(() => BOOKING_FIELDS[step] ?? [], [step])

  return {
    step,
    current: BOOKING_STEPS[step - 1],
    fields,
    values,
    setField,
    back,
    submit,
    done,
    isLast: step === BOOKING_STEPS.length,

    packages: BOOKING_PACKAGES,
    selected: BOOKING_PACKAGES[packageIndex],
    packageIndex,
    setPackageIndex,
    choosing,
    openChooser,
    closeChooser: () => setChoosing(false),
    deckIndex,
    setDeckIndex,
    chooseDeckPackage,
  }
}
