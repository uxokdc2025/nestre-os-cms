import type { Metadata } from 'next'
import Link from 'next/link'
import { abs, ogFor, siteGraph } from '@/lib/seo'
import { COVER, COVER_ALT, EPISODES_PATH, HUB_PATH, jsonLd, seasons } from '@/lib/podcast'
import { EpisodeCard, PlatformLinks } from '../ui'
import styles from '../podcast.module.css'

// "View All Episodes" from the hub: every episode, grouped by season, in the
// same season bands and cards the hub used before its episodes became a rail.
const TITLE = 'All Episodes | Better Mind Podcast'
const DESCRIPTION =
  'Every episode of The Better Mind Podcast, powered by NESTRE, with Dr. Tommy Shavers and Chloe DeLuca.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: abs(EPISODES_PATH) },
  openGraph: {
    ...ogFor(EPISODES_PATH, TITLE, DESCRIPTION),
    images: [{ url: COVER, width: 1600, height: 1600, alt: COVER_ALT }],
  },
}

export default function AllEpisodesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteGraph())} />
      <main id="main" className={styles.page}>
        <section className={styles.epHero}>
          <div className="wrap">
            <Link href={HUB_PATH} className={styles.back}>
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden
              >
                <path d="M15 6 9 12l6 6" />
              </svg>
              The Better Mind Podcast
            </Link>
            <h1>All Episodes</h1>
            <PlatformLinks />
          </div>
        </section>

        {seasons().map((season) => (
          <section
            key={season.id}
            id={season.id}
            className={`${styles.band} ${styles.navy} ${styles.season}`}
            aria-labelledby={`${season.id}-title`}
          >
            <div className="wrap">
              <div className={styles.seasonHead}>
                <h2 id={`${season.id}-title`}>{season.title}</h2>
                {season.dek ? <p className={styles.lead}>{season.dek}</p> : null}
              </div>
              <div className={styles.grid}>
                {season.episodes.map((ep) => (
                  <EpisodeCard key={ep.slug} ep={ep} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>
    </>
  )
}
