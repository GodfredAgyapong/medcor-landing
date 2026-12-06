import { useCallback, useMemo, useState } from 'react'
import { BOOKING_FIELDS, BOOKING_FIELD_NAMES, BOOKING_STEPS } from '../data/booking'

const emptyValues = () =>
  Object.fromEntries(BOOKING_FIELD_NAMES.map((name) => [name, name === 'country' ? 'USA' : '']))

/**
 * The three-step booking form: which step is showing, what has been typed,
 * and whether it has been sent.
 *
 * Values are kept for every step at once, so stepping back and forward does
 * not lose anything the reader already typed.
 */
export default function useBookingForm() {
  const [step, setStep] = useState(1)
  const [values, setValues] = useState(emptyValues)
  const [done, setDone] = useState(false)

  const setField = useCallback((name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
  }, [])

  const back = useCallback(() => {
    setStep((current) => Math.max(1, current - 1))
  }, [])

  const submit = useCallback(
    (event) => {
      event.preventDefault()
      if (step < BOOKING_STEPS.length) {
        setStep(step + 1)
        return
      }
      // TODO: send `values` to the booking endpoint. Nothing leaves the
      // browser yet - see the note in the README before this goes live, since
      // these answers include health information about a named third party.
      setDone(true)
    },
    [step],
  )

  const fields = useMemo(() => BOOKING_FIELDS[step] ?? [], [step])
  const current = BOOKING_STEPS[step - 1]
  const isLast = step === BOOKING_STEPS.length

  return { step, current, fields, values, setField, back, submit, done, isLast }
}
