import { LINKS } from './links'

/**
 * The four FAQ rows, question and answer, from the FAQ Item component in the
 * Figma file.
 *
 * An answer is a list of parts so one of them can carry a link: a string is
 * plain text, an object is an anchor.
 */
export const FAQ_ITEMS = [
  {
    id: 'free',
    question: 'Is Medcor free to use?',
    answer: ['Yes. Medcor is free to use, and you don’t need a monthly subscription.'],
  },
  {
    id: 'hospitals',
    question: 'Which hospitals are on Medcor?',
    answer: [
      'You’ll find all hospitals associated with the Africa Medical Tourism Council (AMTC) on Medcor. We look forward to adding even more in the near future.',
    ],
  },
  {
    id: 'privacy',
    question: 'Is my health information safe?',
    answer: [
      'Yes. We handle your information in line with Ghana’s Data Protection Act, 2012 (Act 843). We collect only what’s necessary, limit who can access it and never sell your personal or health information. See our ',
      { label: 'Privacy Policy', href: LINKS.privacy },
      ' to learn more about your rights.',
    ],
  },
  {
    id: 'account',
    question: 'Do I need an account to access Medcor’s services?',
    answer: ['Yes. You’ll need to sign up on the platform before you can use our services.'],
  },
]
