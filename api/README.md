# The waitlist endpoint

`POST /api/waitlist` takes `{ "email": "..." }`, checks it, and asks Resend to
email it to whoever runs the waitlist. It runs on Vercel so the API key stays
on the server; the browser never sees it.

## What to set, and where

In the Vercel project: **Settings → Environment Variables**. Add all three for
Production, Preview and Development. Do not put the key in this repository or
paste it into a chat — anything committed is effectively public.

| Variable | What it is |
| --- | --- |
| `RESEND_API_KEY` | From [resend.com/api-keys](https://resend.com/api-keys). A **Sending access** key is enough. |
| `WAITLIST_FROM` | The sender, e.g. `Medcor <waitlist@yourdomain.com>`. Must be on a domain verified in Resend. |
| `WAITLIST_TO` | Where the notifications land, e.g. `africamedicaltourism@gmail.com`. |

Redeploy after adding them — environment variables are read at run time, but a
running deployment keeps the values it started with.

## Verifying the sender

Resend will only send from a domain you have verified under
[Domains](https://resend.com/domains), which means adding the DNS records it
gives you. Until that is done you can set `WAITLIST_FROM` to
`onboarding@resend.dev`, which works but **only delivers to the address that
owns the Resend account** — fine for a first test, not for live.

## Until it is configured

The endpoint answers `503` and the form says the waitlist is not taking
sign-ups. That is deliberate: it is better than showing someone "You're on the
list" when nothing was recorded.

## Worth knowing

- The endpoint is public. It has a small in-memory throttle, but instances are
  ephemeral, so real protection needs something durable in front of it.
- Addresses are emailed, not stored. If you want a list you can query later,
  the next step is a database or a Resend audience.
