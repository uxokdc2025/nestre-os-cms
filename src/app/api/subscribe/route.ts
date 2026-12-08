import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { SUBSCRIBE_CONSENT } from '@/lib/subscribe'

export const runtime = 'nodejs'

// NESTRE subscription form (bottom of /podcast). POST { fullName, email, phone,
// source?, company? }. `company` is a honeypot: bots fill it, humans never see it.
// Saves the sign-up to the Payload `subscribers` collection (CMS > Leads >
// Subscribers) with the consent copy shown and a timestamp. No third-party call,
// no secrets: it only needs the database the CMS already uses.
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 })
  }

  const str = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max)
  if (str(body.company, 200)) return NextResponse.json({ ok: true }) // silently drop bots

  const fullName = str(body.fullName, 120)
  const email = str(body.email, 160).toLowerCase()
  const phone = str(body.phone, 40)
  const digits = phone.replace(/\D/g, '')
  const source = str(body.source, 120).startsWith('/') ? str(body.source, 120) : '/podcast'

  const fields: string[] = []
  if (!fullName) fields.push('fullName')
  if (!EMAIL.test(email)) fields.push('email')
  if (phone && (digits.length < 10 || digits.length > 15)) fields.push('phone')
  if (fields.length) return NextResponse.json({ error: 'invalid', fields }, { status: 422 })

  try {
    const payload = await getPayload({ config: await config })
    await payload.create({
      collection: 'subscribers',
      overrideAccess: true,
      data: {
        fullName,
        email,
        phone: phone || undefined,
        source,
        consentText: SUBSCRIBE_CONSENT,
        consentAt: new Date().toISOString(),
      },
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[subscribe] save failed', err instanceof Error ? err.message : err)
    return NextResponse.json({ error: 'save_failed' }, { status: 503 })
  }
}
