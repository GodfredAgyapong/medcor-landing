import { useEffect, useRef } from 'react'
import closeIcon from '../assets/icons/dialog-close.svg'
import PackageCardMobile from '../shared/PackageCardMobile'

/**
 * Choosing a package on a phone: the full list, over the blurred form.
 *
 * Opens only when the reader taps Select Package, so arriving on the page
 * still shows the step they came for. Each row is the same 189px summary the
 * file draws, with its own "What's included" to open.
 */
export default function MobilePackageSheet({ packages, selectedId, onSelect, onClose }) {
  const panelRef = useRef(null)
  const opener = useRef(null)

  // Nothing behind the sheet should scroll while it is open.
  useEffect(() => {
    opener.current = document.activeElement
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
      opener.current?.focus?.()
    }
  }, [])

  // Escape closes; Tab stays inside.
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusable = panel.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])')
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Choose a care package"
      /* backdrop-blur is what softens the form underneath. */
      className="dialog-scrim fixed inset-0 z-[100] flex flex-col bg-[rgba(12,14,12,0.45)] backdrop-blur-[6px]"
    >
      <div className="flex w-full shrink-0 items-center justify-between gap-4 px-6 pt-5 pb-3">
        <p className="font-ui text-[20px] leading-7 font-normal text-white">Choose a package</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand-50 transition-opacity hover:opacity-80"
        >
          <img src={closeIcon} alt="" aria-hidden="true" width="20" height="20" className="block size-5" />
        </button>
      </div>

      <div className="flex min-h-px w-full flex-1 flex-col gap-4 overflow-y-auto px-6 pt-1 pb-8">
        {packages.map((pkg, index) => (
          <PackageCardMobile
            key={pkg.id}
            pkg={pkg}
            actionLabel={pkg.id === selectedId ? 'Keep this package' : 'Select Package'}
            onAction={() => onSelect(index)}
            className={`w-full shrink-0 ${
              pkg.id === selectedId ? 'ring-2 ring-brand-500 ring-offset-2 ring-offset-transparent' : ''
            }`}
          />
        ))}
      </div>
    </div>
  )
}
