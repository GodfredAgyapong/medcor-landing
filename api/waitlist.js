/**
 * POST /api/waitlist  { email }
 *
 * Hands the address to Resend, which emails it to whoever runs the waitlist.
 * Runs on Vercel, so the API key never reaches the browser.
 *
 * Needs three environment variables (see api/README.md):
 *   RESEND_API_KEY  the key from resend.com/api-keys
 *   WAITLIST_FROM   a sender on a domain verified in Resend
 *   WAITLIST_TO     where the notifications land
 */

const RESEND_ENDPOINT = 'https://api.resend.com/emails'

/*
 * Deliberately strict. No whitespace, so nothing can be smuggled into a
 * header, and none of the punctuation that only shows up when someone is
 * trying to get markup or a second address through.
 */
const EMAIL = /^[^\s@<>"'`,;\()[\]]+@[^\s@<>"'`,;\()[\]]+\.[^\s@<>"'`,;\()[\]]{2,}$/

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )

/*
 * A warm instance remembers the last few callers, which stops a naive loop.
 * It is not real rate limiting — instances come and go and each has its own
 * memory — so put something durable in front of this if it gets abused.
 */
const RECENT = new Map()
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 5

function tooMany(ip) {
  const now = Date.now()
  const hits = (RECENT.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  RECENT.set(ip, hits)
  if (RECENT.size > 500) RECENT.clear()
  return hits.length > MAX_PER_WINDOW
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.WAITLIST_FROM
  const to = process.env.WAITLIST_TO

  if (!apiKey || !from || !to) {
    // Loud in the logs, vague to the caller: the gap is ours, not theirs.
    console.error('waitlist: set RESEND_API_KEY, WAITLIST_FROM and WAITLIST_TO')
    return res.status(503).json({ error: 'The waitlist is not taking sign-ups yet.' })
  }

  const ip =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown'
  if (tooMany(ip)) {
    return res.status(429).json({ error: 'That is a lot of tries. Give it a minute.' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      body = {}
    }
  }

  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  if (email.length > 254 || !EMAIL.test(email)) {
    return res.status(400).json({ error: 'That does not look like an email address.' })
  }

  let response
  try {
    response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Medcor waitlist: ${email}`,
        text: `${email} joined the Medcor waitlist.`,
        html: `<p><strong>${escapeHtml(email)}</strong> joined the Medcor waitlist.</p>`,
      }),
    })
  } catch (error) {
    console.error('waitlist: could not reach Resend', error)
    return res.status(502).json({ error: 'We could not reach the mail service. Please try again.' })
  }

  if (!response.ok) {
    console.error('waitlist: Resend returned', response.status, await response.text())
    return res.status(502).json({ error: 'We could not save that just now. Please try again.' })
  }

  return res.status(200).json({ ok: true })
}
