import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import closeIcon from '../assets/icons/dialog-close.svg'
import successMark from '../assets/images/waitlist-success.webp'

const WaitlistContext = createContext({ open: () => {} })

/** `const { open } = useWaitlist()` on any control that joins the waitlist. */
export const useWaitlist = () => useContext(WaitlistContext)

/**
 * Holds the waitlist dialog for the whole app.
 *
 * It renders alongside `children` rather than inside them on purpose: the
 * desktop page is a CSS-scaled canvas, and `position: fixed` inside a
 * transformed ancestor is positioned against that ancestor, not the viewport.
 * Mounted here, the dialog sits over the page at its true size.
 */
export function WaitlistProvider({ children }) {
  // 'closed' | 'form' | 'done'
  const [state, setState] = useState('closed')
  const opener = useRef(null)

  const open = useCallback(() => {
    opener.current = document.activeElement
    setState('form')
  }, [])

  const close = useCallback(() => {
    setState('closed')
    // Send focus back where it came from, so the keyboard does not start over.
    const previous = opener.current
    opener.current = null
    if (previous?.focus) requestAnimationFrame(() => previous.focus())
  }, [])

  const value = useMemo(() => ({ open }), [open])

  return (
    <WaitlistContext.Provider value={value}>
      {children}
      {state === 'closed' ? null : (
        <WaitlistDialog done={state === 'done'} onJoined={() => setState('done')} onClose={close} />
      )}
    </WaitlistContext.Provider>
  )
}

const PANEL =
  'relative flex w-full flex-col gap-6 rounded-t-[24px] bg-white px-6 pt-4 pb-8 ' +
  'lg:w-[480px] lg:rounded-[24px] lg:px-10 lg:pt-6 lg:pb-10'

const PRIMARY =
  'flex h-12 w-full items-center justify-center rounded-[100px] bg-brand-500 ' +
  'font-ui text-[14px] leading-5 font-medium text-brand-50 transition-opacity ' +
  'not-disabled:cursor-pointer hover:not-disabled:opacity-90 disabled:opacity-70 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500'

function WaitlistDialog({ done, onJoined, onClose }) {
  const panelRef = useRef(null)
  const emailRef = useRef(null)
  const [email, setEmail] = useState('')
  // 'idle' | 'sending' | 'error'
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  // Nothing behind the dialog should scroll while it is open.
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  // Escape closes; Tab stays inside the dialog.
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
      const focusable = panel.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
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

  // Open on the field people came here to fill in.
  useEffect(() => {
    if (!done) emailRef.current?.focus()
  }, [done])

  /*
   * The success screen only appears once the server says the address is in.
   * Anything else leaves the form up with the reason, because telling someone
   * they are on a list they are not on is worse than asking them to retry.
   */
  const onSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setError('')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const body = await response.json().catch(() => ({}))

      if (!response.ok) {
        setStatus('error')
        setError(body.error || 'Something went wrong. Please try again.')
        return
      }

      setStatus('idle')
      onJoined()
    } catch {
      setStatus('error')
      setError('We could not reach the server. Check your connection and try again.')
    }
  }

  return (
    <div
      className="dialog-scrim fixed inset-0 z-[100] flex items-end justify-center bg-[rgba(19,20,19,0.55)] backdrop-blur-[10px] lg:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-title"
        className={`dialog-panel ${PANEL}`}
      >
        {/* Top bar */}
        <div className="flex w-full items-start justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-brand-50 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 lg:size-10"
          >
            <img src={closeIcon} alt="" aria-hidden="true" width="20" height="20" className="block size-5" />
          </button>
        </div>

        {done ? (
          <>
            <div className="flex w-full items-start justify-center">
              <img
                src={successMark}
                alt=""
                aria-hidden="true"
                width="67"
                height="64"
                className="block h-16 w-[67px] rounded-full object-cover"
              />
            </div>

            <div className="flex w-full flex-col gap-2 text-center">
              <p id="waitlist-title" className="font-display w-full text-[26px] leading-[31px] text-ink-500 lg:text-[30px] lg:leading-[36px]">
                You’re on the list
              </p>
              <p className="w-full text-[16px] leading-6 font-normal text-grey-900">
                Thanks for joining. We’ll email you when <span className="text-ink-500">Medcor</span>{' '}
                is ready.
              </p>
            </div>

            <button type="button" onClick={onClose} className={PRIMARY}>
              Done
            </button>
          </>
        ) : (
          <>
            <div className="flex w-full flex-col gap-2">
              <p id="waitlist-title" className="font-display w-full text-[26px] leading-[31px] text-ink-500 lg:text-[30px] lg:leading-[36px]">
                Join the Medcor waitlist
              </p>
              <p className="w-full text-[16px] leading-6 font-normal text-grey-900">
                Be first to book specialists, check bed availability and order medicines.
              </p>
            </div>

            <form onSubmit={onSubmit} className="flex w-full flex-col gap-4">
              <div className="flex w-full flex-col gap-2">
                <label htmlFor="waitlist-email" className="w-full text-[14px] leading-[17px] font-medium text-ink-500">
                  Email address
                </label>
                <input
                  ref={emailRef}
                  id="waitlist-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  disabled={status === 'sending'}
                  aria-describedby={error ? 'waitlist-error' : undefined}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (error) setError('')
                  }}
                  className="h-[52px] w-full rounded-[12px] border border-[#c2c2c2] bg-white px-5 text-[16px] text-ink-500 outline-none placeholder:text-[#6b6f6c] focus-visible:border-brand-500 lg:border-grey-100"
                />
              </div>

              <button type="submit" disabled={status === 'sending'} className={PRIMARY}>
                {status === 'sending' ? 'Joining…' : 'Join Waitlist'}
              </button>

              {error ? (
                <p
                  id="waitlist-error"
                  role="alert"
                  className="w-full text-center text-[14px] leading-5 font-medium text-[#8c2f23]"
                >
                  {error}
                </p>
              ) : null}

              <p className="w-full text-center text-[14px] leading-5 font-normal text-grey-900">
                We’ll only use your email for Medcor waitlist and launch updates.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
