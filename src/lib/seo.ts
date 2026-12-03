// AI-SEO / GEO: static, server-rendered structured data + site constants.
// Domain cut over to nestreperformance.com (Sept 2026) — canonicals/sitemap/OG use it.
import { consultCostAnswer, CONSULT_COST_TOKEN, type Region } from './consult-pricing'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://nestreperformance.com'
export const SITE_NAME = 'NESTRE'
export const ORG_ID = `${SITE_URL}/#org`
export const SITE_ID = `${SITE_URL}/#website`

export const abs = (path = '/') => (path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`)

const KNOWS_ABOUT = [
  'Cognitive performance',
  'Cognitive fitness',
  'NeuroStrength Training',
  'Neurofeedback',
  'Brain training',
  'Cognitive performance data',
  'Mental performance',
  'Executive function',
  'Mindset training',
  'Human performance',
]

const CONTACT = { email: 'info@nestreperformance.com', phone: '+1-689-710-3260' }

// Verified public profiles for the NESTRE entity — sameAs disambiguates the brand
// across the web so answer engines connect these to the Organization.
const APP_STORE_IOS = 'https://apps.apple.com/us/app/nestre-health-and-performance/id6443393462'
const APP_STORE_ANDROID = 'https://play.google.com/store/apps/details?id=com.nestreapp.prod'
export const PODCAST_SPOTIFY = 'https://open.spotify.com/show/5rL7sOe1lvUmH814dzzbGp'
export const PODCAST_APPLE = 'https://podcasts.apple.com/us/podcast/better-mind/id1825077930'
export const PODCAST_YOUTUBE = 'https://www.youtube.com/@BetterMindPodcast'
export const PODCAST_FEED = 'https://rss.buzzsprout.com/2514540.rss'
export const podcastSeriesId = () => `${SITE_URL}/podcast#series`
const OFFICIAL_SITE = 'https://nestreperformance.com'
// The five profiles linked from the site footer.
const SOCIAL = [
  'https://www.instagram.com/nestrebetter/',
  'https://x.com/NESTREBetter',
  'https://www.facebook.com/NESTREBetter/',
  'https://www.linkedin.com/company/nestre',
  PODCAST_YOUTUBE,
]
const SAME_AS = [OFFICIAL_SITE, APP_STORE_IOS, APP_STORE_ANDROID, PODCAST_SPOTIFY, PODCAST_APPLE, ...SOCIAL]

const LABS = [
  {
    name: 'NESTRE Neuro Lab — Lake Nona',
    street: '6775 Chopra Ter',
    locality: 'Orlando', region: 'FL', postal: '32827', country: 'US',
    inside: 'Inside Lake Nona Performance Club',
  },
  {
    name: 'NESTRE Neuro Lab — Winter Park',
    street: '2200 Lee Rd',
    locality: 'Winter Park', region: 'FL', postal: '32789', country: 'US',
    inside: 'Winter Park, Florida',
  },
]

/** Site-wide @graph: Organization + WebSite + the 3 Neuro Labs + the App. */
export function siteGraph() {
  const org = {
    '@type': ['Organization', 'MedicalBusiness'],
    '@id': ORG_ID,
    name: 'NESTRE Health & Performance',
    alternateName: 'NESTRE',
    url: SITE_URL,
    logo: abs('/api/media/file/wordmark-white.png'),
    description:
      'NESTRE turns cognitive performance data into personalized NeuroStrength Training — guided by a NeuroTrainer. A neuro-strength company for cognitive fitness and human performance.',
    email: CONTACT.email,
    telephone: CONTACT.phone,
    knowsAbout: KNOWS_ABOUT,
    contactPoint: {
      '@type': 'ContactPoint',
      email: CONTACT.email,
      telephone: CONTACT.phone,
      contactType: 'customer service',
    },
    foundingDate: '2018',
    sameAs: SAME_AS,
    // Connects the NESTRE entity to Better Mind for answer engines. The series
    // node itself is defined on /podcast.
    subjectOf: { '@id': podcastSeriesId() },
    founder: [
      { '@type': 'Person', name: 'Dr. Tommy Shavers' },
      { '@type': 'Person', name: 'Julius Thomas' },
    ],
  }

  const website = {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  }

  const labs = LABS.map((l, i) => ({
    '@type': 'MedicalBusiness',
    '@id': `${SITE_URL}/neuro-labs#lab-${i}`,
    name: l.name,
    parentOrganization: { '@id': ORG_ID },
    url: `${SITE_URL}/neuro-labs`,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      ...(l.street ? { streetAddress: l.street } : {}),
      addressLocality: l.locality,
      addressRegion: l.region,
      ...(l.postal ? { postalCode: l.postal } : {}),
      addressCountry: l.country,
    },
    description: l.inside,
  }))

  const app = {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/the-app#app`,
    name: 'NESTRE App',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'iOS, Android',
    publisher: { '@id': ORG_ID },
    description:
      'Daily cognitive workouts, mental framing (Frame It), Mindset Minutes, and Mindset Music — cognitive fitness for your everyday routine.',
    url: `${SITE_URL}/the-app`,
    sameAs: [APP_STORE_IOS, APP_STORE_ANDROID],
    downloadUrl: [APP_STORE_IOS, APP_STORE_ANDROID],
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  }

  return { '@context': 'https://schema.org', '@graph': [org, website, ...labs, app] }
}

/** FAQPage built from a page's faq blocks (answer engines lift these verbatim).
 *  Resolves the region-aware {{consultCost}} token so structured data matches
 *  what the visitor sees on the page. */
export function faqGraph(layout: any[], region: Region = 'default'): object | null { // eslint-disable-line @typescript-eslint/no-explicit-any
  const items: { q: string; a: string }[] = []
  for (const b of layout || []) {
    if (b?.blockType === 'faq' && Array.isArray(b.items)) {
      for (const it of b.items) if (it?.q && it?.a) items.push({ q: it.q, a: (it.a as string).includes(CONSULT_COST_TOKEN) ? (it.a as string).replace(CONSULT_COST_TOKEN, consultCostAnswer(region)) : it.a })
    }
  }
  if (!items.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  }
}

/** WebPage + Breadcrumb JSON-LD for a standalone page (legal/support). Ties the
 *  page to the Organization/WebSite graph so answer engines place it in context. */
export function webPageGraph(name: string, path: string, description?: string): object {
  const url = abs(path)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name,
        ...(description ? { description } : {}),
        isPartOf: { '@id': SITE_ID },
        about: { '@id': ORG_ID },
        inLanguage: 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
    ],
  }
}

/** Root layout template appends ' · NESTRE'. Titles that already contain the brand opt out. */
export function pageTitle(title: string): string | { absolute: string } {
  return /nestre/i.test(title) ? { absolute: title } : title
}

/** A child `openGraph` replaces the layout's wholesale, so it has to re-carry
 *  images/type/siteName — this is what keeps og:url on the page's own URL. */
export function ogFor(path: string, title?: string, description?: string) {
  return {
    type: 'website' as const, siteName: 'NESTRE', locale: 'en_US', url: abs(path),
    ...(title ? { title } : {}), ...(description ? { description } : {}),
    images: [{ url: '/og', width: 1200, height: 630, alt: title || 'NESTRE — Performance. From within.' }],
  }
}

/** JSON-LD for standalone routes: the site graph plus a WebPage/Breadcrumb node. */
export function pageGraphs(name: string, path: string, description?: string) {
  return [siteGraph(), webPageGraph(name, path, description)]
}

/** Meta descriptions (meta description + og:description + twitter:description)
 *  for CMS-rendered pages, kept in code so they ship through staging like any
 *  other change. They take precedence over the CMS `metaDescription` field. */
export const META_DESCRIPTIONS: Record<string, string> = {
  '/': 'NESTRE turns cognitive performance data into personalized NeuroStrength Training, guided by a NeuroTrainer. Train with us in Lake Nona or Winter Park, Florida.',
  '/how-it-works': 'See how NESTRE works: capture your cognitive performance data, review it with a NeuroTrainer, then follow a NeuroStrength Training plan built for you.',
  '/neuro-labs': 'Visit a NESTRE Neuro Lab: Lake Nona, inside Lake Nona Performance Club in Orlando, or Winter Park at Neurovations Clinic. Start with your initial consultation.',
  '/for-teams': 'NESTRE for Teams brings cognitive performance data and personalized NeuroStrength Training to your organization, with the human at the center of performance.',
}
