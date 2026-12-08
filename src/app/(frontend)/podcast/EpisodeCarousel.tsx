'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './podcast.module.css'

// "Our Episodes" rail on /podcast. Same card (EpisodeCard) and the same arrow
// buttons (.rail-arrow) as the site's other carousels. Native horizontal scroll
// and swipe always work, with or without JS. On top of that it advances one card
// every few seconds and loops back to the start, but only while it is on screen,
// the tab is visible, and nobody is hovering, focusing or touching it. With
// prefers-reduced-motion it never moves by itself.
const STEP_MS = 4500
const RESUME_AFTER_TOUCH_MS = 6000

const Arrow = ({ dir }: { dir: 'prev' | 'next' }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    focusable="false"
  >
    <path d={dir === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
  </svg>
)

export function EpisodeCarousel({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const held = useRef(false) // hover / focus / touch
  const visible = useRef(false)
  const resumeTimer = useRef<number | undefined>(undefined)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const sync = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setAtStart(el.scrollLeft <= 2)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2)
  }, [])

  const step = useCallback(() => {
    const el = trackRef.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el) return 0
    const gap = parseFloat(getComputedStyle(el).columnGap || '0') || 0
    return (card?.offsetWidth ?? el.clientWidth * 0.8) + gap
  }, [])

  const move = useCallback(
    (dir: 1 | -1) => {
      trackRef.current?.scrollBy({ left: dir * step(), behavior: 'smooth' })
    },
    [step],
  )

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    sync()
    el.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting
      },
      { threshold: 0.35 },
    )
    io.observe(el)

    const tick = window.setInterval(() => {
      if (reduce.matches || held.current || !visible.current || document.hidden) return
      if (el.scrollWidth - el.clientWidth <= 8) return
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
      if (end) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: step(), behavior: 'smooth' })
    }, STEP_MS)

    const hold = () => {
      window.clearTimeout(resumeTimer.current)
      held.current = true
    }
    const release = () => {
      if (el.contains(document.activeElement)) return
      held.current = false
    }
    const releaseLater = () => {
      window.clearTimeout(resumeTimer.current)
      resumeTimer.current = window.setTimeout(release, RESUME_AFTER_TOUCH_MS)
    }
    el.addEventListener('mouseenter', hold)
    el.addEventListener('mouseleave', release)
    el.addEventListener('focusin', hold)
    const onFocusOut = (e: FocusEvent) => {
      if (!el.contains(e.relatedTarget as Node | null)) held.current = false
    }
    // a trackpad swipe has no hover-out on touch-only devices, so treat it like a touch
    const onWheel = () => {
      hold()
      releaseLater()
    }
    el.addEventListener('focusout', onFocusOut)
    el.addEventListener('touchstart', hold, { passive: true })
    el.addEventListener('touchend', releaseLater, { passive: true })
    el.addEventListener('wheel', onWheel, { passive: true })

    return () => {
      window.clearInterval(tick)
      window.clearTimeout(resumeTimer.current)
      io.disconnect()
      el.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
      el.removeEventListener('mouseenter', hold)
      el.removeEventListener('mouseleave', release)
      el.removeEventListener('focusin', hold)
      el.removeEventListener('focusout', onFocusOut)
      el.removeEventListener('touchstart', hold)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchend', releaseLater)
    }
  }, [step, sync])

  return (
    <div className={styles.carousel}>
      <div className="rail-nav">
        <button
          type="button"
          className="rail-arrow"
          aria-label="Previous episodes"
          onClick={() => move(-1)}
          disabled={atStart}
        >
          <Arrow dir="prev" />
        </button>
        <button
          type="button"
          className="rail-arrow"
          aria-label="Next episodes"
          onClick={() => move(1)}
          disabled={atEnd}
        >
          <Arrow dir="next" />
        </button>
      </div>
      <div ref={trackRef} className={styles.track} role="region" aria-label={label} tabIndex={-1}>
        {children}
      </div>
    </div>
  )
}
