import appStoreIcon from '../assets/icons/app-store.svg'
import googlePlayIcon from '../assets/icons/google-play.svg'
import Action from '../shared/Action'
import { LINKS, linkOr } from '../data/links'

/** The app-download pill, 48px tall on mobile. */
export default function MobileAppPill({ label = 'Coming Soon', className = '' }) {
  return (
    <Action
      href={linkOr(LINKS.appStore)}
      label="Get the Medcor app"
      className={`flex h-12 items-center justify-center gap-2 rounded-full bg-brand-50 p-4 ${className}`}
    >
      <span className="flex items-center gap-0.5 border-r border-brand-900 pr-2">
        <img loading="lazy" decoding="async" src={appStoreIcon} alt="" width="24" height="24" className="block size-6" />
        <img loading="lazy" decoding="async" src={googlePlayIcon} alt="" width="24" height="24" className="block size-6" />
      </span>
      <span className="font-ui text-[14px] leading-5 font-medium whitespace-nowrap text-brand-900">
        {label}
      </span>
    </Action>
  )
}
