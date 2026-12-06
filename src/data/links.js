/**
 * Every destination on the site, in one place.
 *
 * Anything left as an empty string falls back to scrolling to the waitlist
 * section, so no control is ever dead — but those are placeholders, not real
 * destinations. Fill them in and the buttons point at the real thing.
 */
export const LINKS = {
  // TODO: real store listings once the apps ship.
  appStore: '',
  googlePlay: '',

  // TODO: the waitlist form (Tally, Google Form, own page...).
  waitlist: '',

  // TODO: the web app, for "Try it on Web".
  webApp: '',

  // TODO: the number behind every "Call Us".
  phone: '',

  // TODO: social profiles.
  instagram: '',
  x: '',
  linkedin: '',

  // The Request Booking flow, served by the in-app router.
  booking: '/request-booking',

  // The legal pages, served by the in-app router.
  privacy: '/privacy',
  terms: '/terms',
  dataProtection: '/data-protection',
}

/** Where unresolved links go, so nothing is a dead end. */
export const WAITLIST_ANCHOR = '/#waitlist'

/** In-page section ids, used by the nav and the footer. */
/**
 * In-page section ids, used by the nav and the footer.
 *
 * They carry a leading "/" so they also work from a legal page: the router
 * takes the reader back to the landing page and then to the section.
 */
export const SECTIONS = {
  top: '/#top',
  services: '/#services',
  howItWorks: '/#how-it-works',
  campaigns: '/#campaigns',
  faq: '/#faq',
  waitlist: WAITLIST_ANCHOR,
}

/** A link, or the waitlist anchor when we do not have one yet. */
export const linkOr = (url, fallback = WAITLIST_ANCHOR) => url || fallback

/** `tel:` href, stripped to digits and a leading +. */
export const telHref = (phone) =>
  phone ? `tel:${phone.replace(/[^+\d]/g, '')}` : WAITLIST_ANCHOR

/** True for destinations that leave the site. */
export const isExternal = (href) => Boolean(href) && /^(https?:|mailto:|tel:)/.test(href)
