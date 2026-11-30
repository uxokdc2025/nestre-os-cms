/* eslint-disable @typescript-eslint/no-explicit-any */

// Pushes a GTM-style event onto window.dataLayer. Safe before any tag loads:
// the array is created if it doesn't exist yet, and GTM replays queued events
// once it starts (it only loads after cookie consent, see Tracking.tsx). Never
// throws, so analytics can't break the UI that calls it.
export function pushDataLayer(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  try {
    const w = window as any
    w.dataLayer = w.dataLayer || []
    w.dataLayer.push({ event, page_location: window.location.href, ...params })
  } catch {
    /* noop */
  }
}
