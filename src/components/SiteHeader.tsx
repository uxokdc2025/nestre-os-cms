'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { ConsultPopover } from './ConsultPopover'
import { SurveyCtaButton } from './SurveyModal'
import { ArrowIcon } from './ArrowIcon'
import { GET_STARTED } from '@/lib/get-started'
import { AD_LANDING } from '@/lib/ad-landing'
import { HOLIDAY_PATH } from '@/lib/holiday-campaign'
import { socialLinks } from '@/lib/socials'
import { SocialIcon } from './SocialIcon'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Internal links use next/link for instant client-side nav (no reload/flash);
// external, mailto, tel and anchors fall back to a plain <a>.
const isInternal = (h?: string) => !!h && h.startsWith('/') && !h.startsWith('//')
function A({ href, children, ...rest }: any) {
  // prefetch={false}: the header renders ~8 nav links; prefetching them all at once
  // fired a burst of RSC fetches at the force-dynamic pages, spiking the DB into
  // 500s that broke the very page you then clicked. Fetch on click instead.
  return isInternal(href) ? <Link href={href} prefetch={false} {...rest}>{children}</Link> : <a href={href || '#'} {...rest}>{children}</a>
}

// Scroll social bar: Instagram, TikTok and YouTube (Chloe, Dec 8). TikTok drops
// out until lib/socials.ts has a URL for it.
const BAR_SOCIALS = socialLinks(['Instagram', 'TikTok', 'YouTube'])

export function SiteHeader({ items, cta, logoUrl }: { items: any[]; cta?: any; logoUrl?: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (href?: string) => {
    if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel')) return false
    return pathname === href || (href !== '/' && pathname.startsWith(href))
  }

  // Brand wordmark — the vector logo (crisp at any size); logoUrl (CMS PNG) is the fallback.
  const Logo = () => (
    <Link href="/" className="brand-left" aria-label="NESTRE — home">
      <img className="nav-logo-img" src="/nestre-logo.svg" alt="NESTRE" />
    </Link>
  )
  void logoUrl

  // The header scrim is a dark→transparent gradient built for dark hero images; on
  // the light legal/support pages it smears over the copy, so use a solid navy block.
  const solid = ['/privacy', '/terms', '/help'].includes(pathname)

  // Ad landing pages (the discovery-call / consultation A/B) get the same stripped
  // header, carrying that page's own CTA: the quiz popup on the discovery pages,
  // the "Choose your location." menu over the two consultation calendars on the
  // consultation ones — the same menu the main site's Book Now button opens.
  // The holiday landing page draws its own header (logo + Book a consultation).
  if (pathname === HOLIDAY_PATH) return null

  const ad = AD_LANDING[pathname]
  if (ad) {
    return (
      <header className={`nav nav-minimal${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap inner">
          <Logo />
          {ad.surveyId ? (
            <SurveyCtaButton surveyId={ad.surveyId} label={ad.ctaLabel} className="btn aqua adl-cta" title={ad.ctaLabel} icon={<ArrowIcon />} />
          ) : (
            <ConsultPopover
              label={ad.ctaLabel}
              className="btn aqua adl-cta"
              locations={ad.bookLocations}
              icon={<ArrowIcon />}
              prerender
              detached
            />
          )}
        </div>
      </header>
    )
  }

  // Get-started landing pages get a stripped header: logo + a single Book button.
  // No nav, no menu. When the page has a survey configured it opens the quiz popup
  // (the same SurveyCtaButton as the page body's main CTA); otherwise it links
  // straight to this location's Acuity booking.
  const landing = GET_STARTED[pathname]
  if (landing) {
    return (
      <header className={`nav nav-minimal${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap inner">
          <Logo />
          {landing.surveyId ? (
            <SurveyCtaButton surveyId={landing.surveyId} label="Book My Consultation" className="btn aqua" title="Book Your NESTRE Consultation" />
          ) : (
            <a className="btn aqua" href={landing.bookUrl} target="_blank" rel="noopener noreferrer">Book My Consultation</a>
          )}
        </div>
      </header>
    )
  }

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}${solid ? ' nav-solid' : ''}`}>
      <div className="wrap inner">
        <button className={`nav-toggle${open ? ' open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span /><span />
        </button>
        <Logo />
        <nav className="links" aria-label="Primary">
          {items?.map((it, i) => (
            <A key={i} href={it.href || '#'} aria-current={isActive(it.href) ? 'page' : undefined}>
              {it.label}
            </A>
          ))}
        </nav>
        <div className="nav-right">
          {cta?.label && <ConsultPopover label={cta.label} listenGlobal />}
        </div>
        {cta?.label && <ConsultPopover label={cta.label} className="btn aqua mobile-cta" wrapClassName="consult-mobile" />}
      </div>

      {/* Persistent social bar: slides out under the header once the page scrolls
          and stays with it, so it never covers a hero at the top of the page. */}
      <div className={`nav-social${scrolled && !open ? ' show' : ''}`} inert={!scrolled || open}>
        <div className="wrap nav-social-inner">
          <span className="nav-social-h">Follow NESTRE</span>
          <ul className="socials nav-socials" aria-label="NESTRE on social media">
            {BAR_SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <SocialIcon name={s.label} size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {open && (
        <div className="nav-mobile" role="dialog" aria-label="Menu">
          {items?.map((it, i) => (
            <A key={i} href={it.href || '#'} aria-current={isActive(it.href) ? 'page' : undefined} onClick={() => setOpen(false)}>
              {it.label}
            </A>
          ))}
          {cta?.label && <ConsultPopover label={cta.label} className="btn aqua" wrapClassName="consult-menu" />}

          <div className="nav-mobile-apps">
            <p className="nav-mobile-h">Get the app</p>
            <div className="nav-app-row">
              <a className="nav-app" href="https://apps.apple.com/us/app/nestre-health-and-performance/id6443393462" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d="M16.4 12.9c0-2 1.6-3 1.7-3-.9-1.4-2.4-1.5-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7.9 1.4 2 2.5 2 1 0 1.3-.6 2.5-.6s1.5.6 2.6.6c1.1 0 1.7-1 2.4-1.9.7-1.1 1-2.1 1-2.2 0 0-1.9-.7-2-2.8zM14.6 6.9c.5-.7.9-1.6.8-2.6-.8 0-1.8.5-2.4 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.8-.4 2.4-1z"/></svg>
                iOS
              </a>
              <a className="nav-app" href="https://play.google.com/store/apps/details?id=com.nestreapp.prod" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d="M3.6 2.3c-.2.2-.3.5-.3.9v17.6c0 .4.1.7.3.9l.1.1L13.5 12 3.7 2.2l-.1.1zM17 15.3l-3.3-3.3-9.4 9.4c.4.3.9.3 1.5 0L17 15.3zM20.7 10.6l-3.2-1.8-3.6 3.2 3.6 3.5 3.2-1.8c.9-.6.9-1.9 0-2.5zM4.3 2.1l9.4 9.4 3.3-3.3L5.8 1.5c-.5-.3-1.1-.3-1.5.6z"/></svg>
                Android
              </a>
            </div>
          </div>

          <div className="nav-mobile-foot">
            <a href="mailto:info@nestreperformance.com">info@nestreperformance.com</a>
            <a href="tel:6897103260">689-710-3260</a>
            <A href="/privacy" onClick={() => setOpen(false)}>Privacy Policy</A>
          </div>
        </div>
      )}
    </header>
  )
}
