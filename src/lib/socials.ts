// NESTRE's public profiles, shared by the footer, the scroll social bar and the
// podcast hero. These are the same verified URLs the footer has always used
// (from nestreperformance.com); the YouTube link is the Better Mind share URL
// NESTRE supplied on 2026-11-18, so it keeps their `si` param.
export const SOCIAL_URLS = {
  Instagram: 'https://www.instagram.com/nestrebetter/',
  X: 'https://x.com/NESTREBetter',
  Facebook: 'https://www.facebook.com/NESTREBetter/',
  LinkedIn: 'https://www.linkedin.com/company/nestre',
  YouTube: 'https://youtube.com/@bettermindpodcast?si=knVkWz9FL59o8_r_',
  Spotify: 'https://open.spotify.com/show/5rL7sOe1lvUmH814dzzbGp',
  ApplePodcasts: 'https://podcasts.apple.com/us/podcast/better-mind/id1825077930',
  // No NESTRE TikTok profile is on record yet. Add the URL here and it shows up
  // in the scroll social bar automatically.
  TikTok: '',
} as const

export type SocialName = keyof typeof SOCIAL_URLS

export type SocialLink = { label: SocialName; href: string }

/** The named profiles, in order, skipping any without a URL. */
export function socialLinks(names: SocialName[]): SocialLink[] {
  return names.filter((n) => SOCIAL_URLS[n]).map((n) => ({ label: n, href: SOCIAL_URLS[n] }))
}
