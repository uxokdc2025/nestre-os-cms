import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { SITE_URL } from '@/lib/seo'
import { podcastSitemapEntries } from '@/lib/podcast'

export const dynamic = 'force-dynamic'

const PRIORITY: Record<string, number> = { home: 1.0, 'how-it-works': 0.9, 'neuro-labs': 0.9, 'the-app': 0.8, 'book-a-consultation': 0.8 }

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const payload = await getPayload({ config: await config })
    const { docs } = await payload.find({ collection: 'pages', limit: 100, depth: 0, draft: false })
    const cms = (docs as { slug: string; updatedAt?: string }[]).map((p) => ({
      url: p.slug === 'home' ? SITE_URL : `${SITE_URL}/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: PRIORITY[p.slug] ?? 0.7,
    }))
    // Standalone routes (not CMS pages). /news is hidden from nav but indexed for SEO.
    // /holiday is a standalone campaign page, now linked from the main nav.
    // Review builds (/the-app-v2, /our-story-v2) are noindex and intentionally omitted.
    const extra = [
      { url: `${SITE_URL}/holiday`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
      { url: `${SITE_URL}/for-veterans`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
      { url: `${SITE_URL}/news`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.6 },
      { url: `${SITE_URL}/privacy`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.2 },
      { url: `${SITE_URL}/terms`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.2 },
      { url: `${SITE_URL}/help`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.3 },
      { url: `${SITE_URL}/get-started-at-lnpc`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
      { url: `${SITE_URL}/get-started-at-neurovations`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
      { url: `${SITE_URL}/schedule-with-nestre-at-lake-nona-performance-club`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
      { url: `${SITE_URL}/schedule-with-nestre-at-neurovations-clinic`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    ]
    // A CMS page can share a slug with a standalone route (/help, /privacy, /terms),
    // so keep the first entry for each URL and drop the repeats.
    const seen = new Set<string>()
    return [...cms, ...extra, ...podcastSitemapEntries()].filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)))
  } catch {
    return [
      { url: SITE_URL, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1 },
      ...podcastSitemapEntries(),
    ]
  }
}
