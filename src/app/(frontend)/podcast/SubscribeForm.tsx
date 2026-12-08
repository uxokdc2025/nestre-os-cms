'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { SUBSCRIBE_CONSENT } from '@/lib/subscribe'
import styles from './podcast.module.css'

// NESTRE subscription form (bottom of /podcast). Posts JSON to /api/subscribe,
// which saves the sign-up in the CMS (Leads > Subscribers). Same consult-field
// inputs, honeypot and aqua submit button as the site's other forms.
type Field = 'fullName' | 'email' | 'phone'

const [CONSENT_LEAD] = SUBSCRIBE_CONSENT.split('See our Privacy Policy and Terms.')

export function SubscribeForm({ source = '/podcast' }: { source?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [bad, setBad] = useState<Field[]>([])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'sending') return
    const fd = new FormData(e.currentTarget)
    const data = Object.fromEntries(fd.entries()) as Record<string, string>
    const missing: Field[] = []
    if (!data.fullName?.trim()) missing.push('fullName')
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email?.trim() || '')) missing.push('email')
    const digits = (data.phone || '').replace(/\D/g, '')
    if (data.phone?.trim() && (digits.length < 10 || digits.length > 15)) missing.push('phone')
    setBad(missing)
    if (missing.length) return
    setState('sending')
    try {
      const r = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source }),
      })
      if (r.status === 422) {
        const j = await r.json().catch(() => ({}))
        setBad(Array.isArray(j.fields) ? j.fields : [])
        setState('idle')
        return
      }
      setState(r.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'sent') {
    return (
      <div className={`consult-done ${styles.subscribeDone}`} role="status">
        <p className="consult-eyebrow">Subscribed</p>
        <h3 className="consult-title">You&rsquo;re on the list.</h3>
      </div>
    )
  }

  const cls = (f: Field) => `consult-field${bad.includes(f) ? ' has-err' : ''}`
  return (
    <form className={styles.subscribeForm} onSubmit={onSubmit} noValidate>
      <label className={cls('fullName')}>
        <span>Full name</span>
        <input name="fullName" type="text" required autoComplete="name" aria-invalid={bad.includes('fullName')} />
      </label>
      <label className={cls('email')}>
        <span>Email address</span>
        <input name="email" type="email" required autoComplete="email" aria-invalid={bad.includes('email')} />
      </label>
      <label className={cls('phone')}>
        <span>Phone number</span>
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={bad.includes('phone')} />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="consult-hp" />
      <button type="submit" className="btn aqua" disabled={state === 'sending'}>
        {state === 'sending' ? 'Subscribing…' : 'Subscribe'}
      </button>
      {bad.length > 0 && (
        <p className="consult-err" role="alert">
          Please check {bad.map((f) => ({ fullName: 'your full name', email: 'your email address', phone: 'your phone number' }[f])).join(' and ')}.
        </p>
      )}
      {state === 'error' && (
        <p className="consult-err" role="alert">
          Something went wrong. Please try again.
        </p>
      )}
      <p className={styles.consent}>
        {CONSENT_LEAD}See our <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms</Link>.
      </p>
    </form>
  )
}
