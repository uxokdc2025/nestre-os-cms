import Link from 'next/link'
import { HOLIDAY_CAMPAIGN as C, holidayOfferActive } from '@/lib/holiday-campaign'

// Contextual link to the holiday page, shown under the closing "book" buttons on
// the homepage and /book-a-consultation. Renders nothing once the offer ends
// (offerEndsOn in lib/holiday-campaign.ts), so it disappears on its own.
export function HolidayOfferNote() {
  if (!holidayOfferActive(C)) return null
  return (
    <p className="holiday-offer-note">
      <Link href={C.path} prefetch={false}>See the {C.hero.eyebrow}</Link> — ends {C.offerEndsOn}.
    </p>
  )
}
