import { getPayload } from 'payload'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import config from '@/payload.config'
import { RenderBlocks } from '@/components/RenderBlocks'
import { MindsetRing } from '@/components/MindsetRing'
import { Reveal } from '@/components/Reveal'
import { ReadingReveal } from '@/components/ReadingReveal'
import { siteGraph, faqGraph, pageTitle, SITE_URL, META_DESCRIPTIONS } from '@/lib/seo'
import { getRegion } from '@/lib/geo-pricing'
import { HolidayOfferNote } from '@/components/HolidayOfferNote'

export const dynamic = 'force-dynamic'

async function getPage(slugParts?: string[], draft = false) {
  const slug = slugParts?.join('/') || 'home'
  // /appv2 is a sandbox that reuses the-app content while we iterate on the
  // Mindset-ring persona experiment, without changing the live /the-app.
  const dbSlug = slug === 'appv2' ? 'the-app' : slug
  const payload = await getPayload({ config: await config })
  const [pages, nav, footer, brand] = await Promise.all([
    payload.find({ collection: 'pages', where: { slug: { equals: dbSlug } }, depth: 2, limit: 1, draft }),
    payload.findGlobal({ slug: 'nav', depth: 0 }).catch(() => null),
    payload.findGlobal({ slug: 'footer', depth: 0 }).catch(() => null),
    payload.findGlobal({ slug: 'brand', depth: 1 }).catch(() => null),
  ])
  return { page: pages.docs[0] as any, nav: nav as any, footer: footer as any, brand: brand as any }
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug } = await params
  const { page } = await getPage(slug)
  if (!page) return { title: 'Not found' }
  const path = !slug?.length || slug.join('/') === 'home' ? '/' : `/${slug.join('/')}`
  const title = page.metaTitle || page.title
  const description = META_DESCRIPTIONS[path] || page.metaDescription || undefined
  return {
    title: pageTitle(title),
    description,
    ...(slug?.join('/') === 'appv2' ? { robots: { index: false, follow: false } } : {}),
    alternates: { canonical: path === '/' ? SITE_URL : `${SITE_URL}${path}` },
    openGraph: {
      title, description, type: 'website', siteName: 'NESTRE',
      url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
      images: [{ url: '/og', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og'] },
  }
}

export default async function Page({ params, searchParams }: { params: Promise<{ slug?: string[] }>; searchParams?: Promise<Record<string, string | undefined>> }) {
  const { slug } = await params
  const studio = (await searchParams)?.studio === '1'
  const { page } = await getPage(slug) // published (version tables are managed by Payload only)
  if (!page) notFound()

  const region = await getRegion()
  const slugStr = slug?.join('/') || 'home'
  const layout = [...(page.layout || [])]
  // Chloe 26.11.23: session types sit after the consultation intro and before
  // the "Find your place" location cards on /neuro-labs.
  if (slugStr === 'neuro-labs') {
    const i = layout.findIndex((b: any) => b?.blockType === 'locations')
    if (i >= 0 && !layout.some((b: any) => b?.blockType === 'labSessions')) {
      layout.splice(i, 0, { blockType: 'labSessions', id: 'lab-sessions' })
    }
  }
  const faq = faqGraph(layout, region)
  // Mindset ring lives only on the /appv2 sandbox now — removed from live /the-app.
  const afterHero = slugStr === 'appv2' ? <MindsetRing /> : undefined
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph()) }} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />}
      <main id="main" data-page={slugStr}>
        <RenderBlocks
          blocks={layout}
          afterHero={afterHero}
          region={region}
          closingNote={slugStr === 'home' || slugStr === 'book-a-consultation' ? <HolidayOfferNote /> : undefined}
          seasonalHome={slugStr === 'home'}
        />
      </main>
      {!studio && <Reveal />}
      {!studio && <ReadingReveal />}
    </>
  )
}
