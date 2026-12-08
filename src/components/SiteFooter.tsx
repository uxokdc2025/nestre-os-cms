import React from 'react'
import Link from 'next/link'
import { ConsultFooterLink } from './ConsultFooterLink'
import { CareersDrawer } from './CareersDrawer'
import { SocialIcon as Icon } from './SocialIcon'
import { socialLinks } from '@/lib/socials'

const isInternal = (h?: string) => !!h && h.startsWith('/') && !h.startsWith('//')
function A({ href, children, ...rest }: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
  return isInternal(href) ? <Link href={href} {...rest}>{children}</Link> : <a href={href || '#'} {...rest}>{children}</a>
}

// Verified NESTRE channels (lib/socials.ts). The Spotify/Apple podcast links
// match JSON-LD sameAs (lib/seo.ts); the YouTube podcast link is the share URL
// NESTRE supplied on 2026-11-18, so it carries their `si` param and is
// intentionally the one link that differs from sameAs.
const SOCIALS = socialLinks(['Instagram', 'X', 'Facebook', 'LinkedIn', 'YouTube', 'Spotify', 'ApplePodcasts'])
const IOS = 'https://apps.apple.com/us/app/nestre-health-and-performance/id6443393462'
const ANDROID = 'https://play.google.com/store/apps/details?id=com.nestreapp.prod'

const COLUMNS = [
  { heading: 'Explore', links: [
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Neuro Labs', href: '/neuro-labs' },
    { label: 'The App', href: '/the-app' },
  ] },
  { heading: 'Company', links: [
    { label: 'Our Story', href: '/our-story' },
    { label: 'For Teams', href: '/for-teams' },
    // Moved out of the top nav strip (lib/nav.ts) and into Company, Nov 18 2026.
    { label: 'For Veterans', href: '/for-veterans' },
    { label: 'Careers', href: '#', wwu: true }, // opens the careers interest form (drawer)
    // News removed for launch — hold for phase 2 (Sept 21 handoff).
  ] },
]

export function SiteFooter({ logoUrl, footer }: { logoUrl?: string; footer?: any }) { // eslint-disable-line @typescript-eslint/no-explicit-any
  void logoUrl
  const year = new Date().getFullYear()
  const tagline = footer?.tagline || 'Cognitive performance, made personal. Understand your mind, then train it.'
  const email = footer?.contactEmail || 'info@nestreperformance.com'
  const phone = footer?.contactPhone || '689-710-3260'
  const legal = footer?.legalNote || 'NESTRE Health & Performance Inc. All rights reserved.'
  const tel = phone.replace(/[^0-9+]/g, '')
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <Link href="/" aria-label="NESTRE — home">
            <img className="footer-logo" src="/nestre-logo.svg" alt="NESTRE" />
          </Link>
          <p className="footer-tag">{tagline}</p>
          <ul className="socials" aria-label="NESTRE on social media">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav className="footer-cols" aria-label="Footer">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="footer-h">{col.heading}</p>
              {col.links.map((l) => (
                'wwu' in l && l.wwu ? (
                  <CareersDrawer key={l.label} label={l.label} className="footer-link-btn" />
                ) : l.href === '/book-a-consultation' ? (
                  <ConsultFooterLink key={l.label}>{l.label}</ConsultFooterLink>
                ) : (
                  <A key={l.label} href={l.href} {...(('external' in l && l.external) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {l.label}
                  </A>
                )
              ))}
            </div>
          ))}
          <div className="footer-getstarted">
            <a href={IOS} target="_blank" rel="noopener noreferrer">Download App for iOS</a>
            <a href={ANDROID} target="_blank" rel="noopener noreferrer">Download App for Android</a>
          </div>
        </nav>
      </div>
      <div className="wrap footer-bottom">
        <p>© {year} {legal}</p>
        <div className="footer-legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <a href={`mailto:${email}`}>{email}</a>
          <a href={`tel:${tel}`}>{phone}</a>
        </div>
      </div>
    </footer>
  )
}
