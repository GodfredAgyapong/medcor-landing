/**
 * The six care categories behind the Solution tab switcher.
 * `media` points at a file in /public.
 */
export const SOLUTION_CATEGORIES = [
  {
    id: 'beds',
    tab: 'Beds',
    eyebrow: 'FIND A BED',
    heading: 'Explore hospitals with available beds before your journey.',
    benefits: [
      'Live bed status by ward type: ICU, maternity, general and more',
      'Status updated for hospitals accepting emergency cases.',
      'Request a bed or call the hospital in one tap',
    ],
    cta: 'Find a hospital bed',
    media: '/videos/bed-animation.mp4',
  },
  {
    id: 'specialists',
    tab: 'Specialists',
    eyebrow: 'FIND A SPECIALIST',
    heading: 'Book the right doctor in a few taps.',
    benefits: [
      'Search in your own words, by symptom or specialty',
      'Fee and next available time on every card',
      'In person or video, with reminders before your visit',
    ],
    cta: 'Find a specialist',
    media: '/videos/specialist-animation.mp4',
  },
  {
    id: 'medicines',
    tab: 'Medicines',
    eyebrow: 'FIND A MEDICINE',
    heading: 'Skip the pharmacy queue. Get your meds delivered.',
    benefits: [
      'Search and check medicine availability in real time',
      'Upload prescriptions directly from your doctor',
      'Enjoy fast, reliable doorstep delivery',
    ],
    cta: 'Find a specialist',
    media: '/videos/medicine-animation.mp4',
  },
  {
    id: 'labs',
    tab: 'Lab Scans & Procedures',
    eyebrow: 'LAB SCANS & PROCEDURE',
    heading: 'Hassle-free tests and scans with upfront pricing',
    benefits: [
      'Book lab tests and scans with clear prep instructions',
      'Schedule routine procedures with transparent costs',
      'Track your bookings from confirmation to completion',
    ],
    cta: 'Find a hospital bed',
    media: '/videos/lab-animation.mp4',
  },
  {
    id: 'transport',
    tab: 'Transport',
    eyebrow: 'TRANSPORT',
    heading: 'Match your ride to your medical needs',
    benefits: [
      'Choose a ride with wheelchair access, oxygen, and more',
      'Safe transport matched to your health needs',
      'Book your ride or call for help in one tap',
    ],
    cta: 'Book a ride',
    media: '/videos/transport-animation.mp4',
  },
  {
    id: 'homecare',
    tab: 'Homecare',
    eyebrow: 'HOMECARE',
    heading: 'Get trusted medical care right at your doorstep',
    benefits: [
      'Care options by need: nursing, therapy, checkups, and more',
      'Vetted health professionals matched to your condition',
      'Book a home visit or speak with a nurse in one tap',
    ],
    cta: 'Request a home visit',
    media: '/videos/homecare-animation.mp4',
  },
]
