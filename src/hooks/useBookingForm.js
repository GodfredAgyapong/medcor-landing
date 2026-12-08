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

  // Nothing is chosen to begin with: the request cannot be sent without a
  // package. Desktop shows the deck in the panel until one is picked; on a
  // phone the list is a sheet over the form, so it waits to be asked for.
  const [packageIndex, setPackageIndex] = useState(null)
  const [choosing, setChoosing] = useState(false)
  // Which card the deck is showing; only becomes the choice on Select.
  const [deckIndex, setDeckIndex] = useState(0)
  const [missingPackage, setMissingPackage] = useState(false)

  const setField = useCallback((name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
  }, [])

  const back = useCallback(() => {
    setStep((current) => Math.max(1, current - 1))
  }, [])

  const openChooser = useCallback(() => {
    setDeckIndex(packageIndex ?? 0)
    setChoosing(true)
  }, [packageIndex])

  /*
   * `index` lets a caller choose a card it has only just moved to, which a
   * state update would not have applied yet. It is guarded because this also
   * runs straight off a button's onClick, where the first argument is the
   * event.
   */
  const chooseDeckPackage = useCallback(
    (index) => {
      const next = typeof index === 'number' ? index : deckIndex
      setDeckIndex(next)
      setPackageIndex(next)
      setChoosing(false)
      setMissingPackage(false)
    },
    [deckIndex],
  )

  const submit = useCallback(
    (event) => {
      event.preventDefault()
      if (step < BOOKING_STEPS.length) {
        setStep(step + 1)
        return
      }
      // Every step can be filled in, but the request is not a request until
      // it says which package it is for.
      if (packageIndex === null) {
        setMissingPackage(true)
        setChoosing(true)
        return
      }
      // TODO: send { ...values, packageId } to the booking endpoint. Nothing
      // leaves the browser yet, and these answers include health information
      // about a named third party, so wire this up deliberately.
      setDone(true)
    },
    [step, packageIndex],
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
    selected: packageIndex === null ? null : BOOKING_PACKAGES[packageIndex],
    hasPackage: packageIndex !== null,
    missingPackage,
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
