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
    id: 'a-essential-health-check',
    letter: 'A',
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
  {
    id: 'b-wellness-day',
    letter: 'B',
    name: 'Wellness Day',
    description: 'For the mum who deserves a day of rest.',
    benefits: [
      'A day at a wellness centre',
      'Blood sample taken on site',
      'Massage or spa and healthy lunch',
      'Doctor reviews results by phone or video',
    ],
    price: 'From GH₵2,000',
  },
  {
    id: 'c-retreat-and-review',
    letter: 'C',
    name: 'Retreat & Review',
    description: 'A restful getaway with a medical review.',
    benefits: [
      'A night at a partner hotel or resort',
      'Medical review',
      'Spa and meals included',
      'Option to add a companion',
    ],
    price: 'Price on request',
  },
  {
    id: 'd-womens-health-check-45',
    letter: 'D',
    name: `Women's Health Check 45+`,
    description: 'Focused screening for women over 45.',
    benefits: [
      'Gynaecology consultation',
      'Breast examination',
      'Cervical screening',
      'Blood pressure, sugar and cholesterol',
    ],
    price: 'From GH₵2,000',
  },
  {
    id: 'e-mens-health-check-45',
    letter: 'E',
    name: `Men's Health Check 45+`,
    description: 'Focused screening for men over 45.',
    benefits: [
      'Consultation',
      'Blood pressure, sugar and cholesterol',
      'Kidney function',
      'Prostate health discussion',
    ],
    price: 'From GH₵2,000',
  },
  {
    id: 'f-mum-and-dad-together',
    letter: 'F',
    name: 'Mum & Dad Together',
    description: 'Both parents seen on the same day.',
    benefits: [
      'Both parents checked together',
      'Same-day appointments',
      'Lunch or a spa moment together',
    ],
    price: 'Price on request',
  },
  {
    id: 'g-care-at-home',
    letter: 'G',
    name: 'Care at Home',
    description: 'For parents who prefer to stay at home.',
    benefits: [
      'Nurse or doctor visits at home',
      'Results reviewed by video',
      'Medicine delivered if prescribed',
    ],
    price: 'From GH₵2,000',
  },
  {
    id: 'h-a-year-of-care',
    letter: 'H',
    name: 'A Year of Care',
    description: 'Ongoing support through the whole year.',
    benefits: [
      'Initial health check',
      'Quarterly telemedicine reviews',
      'Medication refills',
      'Six-month check-up',
    ],
    price: 'Price on request',
  },
  {
    id: 'i-im-home-for-christmas',
    letter: 'I',
    name: `I'm Home for Christmas`,
    description: 'Visiting Ghana in December? Go with Mum on the day.',
    benefits: [
      'Book around your trip dates',
      'Accompany Mum to her visit',
      'Hear results together',
    ],
    price: 'From GH₵2,000',
  },
]
