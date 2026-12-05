import appStoreIcon from '../assets/icons/app-store.svg'
import googlePlayIcon from '../assets/icons/google-play.svg'
import appStoreIconLight from '../assets/icons/app-store-light.svg'
import googlePlayIconLight from '../assets/icons/google-play-light.svg'
import Action from '../shared/Action'
import { LINKS, linkOr } from '../data/links'

const VARIANTS = {
  // Light pill, dark artwork — nav bar and hero.
  light: {
    shell: 'bg-brand-50',
    divider: 'border-brand-900',
    label: 'text-brand-900',
    appStore: appStoreIcon,
    googlePlay: googlePlayIcon,
  },
  // Green pill, light artwork — waitlist CTA.
  green: {
    shell: 'bg-brand-500',
    divider: 'border-brand-50',
    label: 'text-brand-50',
    appStore: appStoreIconLight,
    googlePlay: googlePlayIconLight,
  },
}

/**
 * The "App Store / Google Play + label" pill.
 * Appears in the nav bar, the hero and the waitlist CTA.
 */
export default function AppDownloadPill({
  label = 'Coming Soon',
  variant = 'light',
  className = '',
}) {
  const style = VARIANTS[variant] ?? VARIANTS.light

  return (
    <Action
      href={linkOr(LINKS.appStore)}
      label="Get the Medcor app"
      className={`flex h-10 items-center justify-center gap-2 rounded-full p-4 hover:opacity-90 ${style.shell} ${className}`}
    >
      <span className={`flex items-center gap-0.5 border-r pr-2 ${style.divider}`}>
        <img loading="lazy" decoding="async" src={style.appStore} alt="" width="24" height="24" className="block size-6" />
        <img loading="lazy" decoding="async" src={style.googlePlay} alt="" width="24" height="24" className="block size-6" />
      </span>
      <span
        className={`font-ui text-[14px] leading-5 font-medium whitespace-nowrap ${style.label}`}
      >
        {label}
      </span>
    </Action>
  )
}
