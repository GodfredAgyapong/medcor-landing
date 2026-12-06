/**
 * The Request Booking flow, as data.
 *
 * Three steps and one package, straight from the wireframes. The fields carry
 * their own input type so the desktop and mobile pages render the same form
 * from the same list.
 */

export const BOOKING_STEPS = [
  { n: 1, label: 'STEP 1 of 3', title: 'Your details' },
  { n: 2, label: 'STEP 2 of 3', title: `Your parent's details` },
  { n: 3, label: 'STEP 3 of 3', title: 'Appointment details' },
]

/**
 * Countries are the one piece the file does not spell out: it shows the
 * control in its default state, USA, with a small round flag. Only that flag
 * exists as an asset, so it shows for USA and the others read as plain names.
 */
export const COUNTRIES = ['USA', 'United Kingdom', 'Canada', 'Germany', 'Ghana', 'Nigeria', 'Other']

export const BOOKING_FIELDS = {
  1: [
    { name: 'fullName', label: 'Full Name', type: 'text', autoComplete: 'name', required: true },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
    { name: 'phone', label: 'Phone Number', type: 'tel', autoComplete: 'tel', required: true },
    { name: 'country', label: 'Country of Residence', type: 'country' },
  ],
  2: [
    { name: 'parentName', label: `Parent's Full Name`, type: 'text', required: true },
    { name: 'parentPhone', label: `Parent's Phone Number`, type: 'phone', prefix: '+233', required: true },
    { name: 'town', label: 'Town or Area', type: 'text', required: true },
    {
      name: 'mobility',
      label: 'Do they have any mobility issues?',
      type: 'select',
      options: ['Yes', 'No', 'Not sure'],
    },
    {
      name: 'help',
      label: 'What help do they need?',
      type: 'text',
      placeholder: 'e.g. uses a walking stick, needs help with stairs',
    },
  ],
  3: [
    {
      name: 'date',
      label: 'Preferred Appointment Date',
      type: 'date',
      placeholder: 'DD / MM / YYYY',
    },
    {
      name: 'message',
      label: 'Message for the Medcor Concierge Team (optional)',
      type: 'textarea',
      placeholder: 'Share anything that will help us prepare for the visit',
    },
  ],
}

/** Every field, in order, for the initial form state. */
export const BOOKING_FIELD_NAMES = Object.values(BOOKING_FIELDS)
  .flat()
  .map((field) => field.name)

export const BOOKING_PACKAGES = [
  {
    id: 'essential',
    badge: 'Most Popular',
    note: '50% off consult applied',
    name: 'Essential Health Check',
    description: 'A thorough, unhurried check-up for any mum.',
    benefits: [
      'Car pick-up and drop-off',
      'Specialist consultation',
      'Lab tests with results explained',
      'Medication only if needed',
    ],
    price: 'From GH₵2,000',
  },
]
