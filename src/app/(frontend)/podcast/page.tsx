import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowIcon } from '@/components/ArrowIcon'
import { abs, ogFor, pageTitle, siteGraph } from '@/lib/seo'
import {
  ABOUT,
  COVER,
  COVER_ALT,
  EPISODES,
  FAQS,
  HUB_DESCRIPTION,
  HUB_INTRO,
  HUB_PATH,
  HUB_TITLE,
  KEY_FACTS,
  START_HERE,
  episodePath,
  formatDate,
  formatDuration,
  hubGraph,
  jsonLd,
  seasons,
  thumbSrc,
} from '@/lib/podcast'
import { EpisodeCard, PlatformLinks } from './ui'
import styles from './podcast.module.css'

const latest = EPISODES[0]

export const metadata: Metadata = {
  title: pageTitle(HUB_TITLE),
  description: HUB_DESCRIPTION,
  alternates: { canonical: abs(HUB_PATH) },
  openGraph: {
    ...ogFor(HUB_PATH, HUB_TITLE, HUB_DESCRIPTION),
    images: [{ url: COVER, width: 1600, height: 1600, alt: COVER_ALT }],
  },
  twitter: {
    card: 'summary_large_image',
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    images: [COVER],
  },
}

export default function PodcastPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteGraph())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(hubGraph())} />
      <main id="main" className={styles.page}>
        <section className={styles.hero} aria-labelledby="podcast-title">
          <div className="wrap">
            <div className={styles.heroGrid}>
              <div>
                <p className={styles.kicker}>The NESTRE podcast</p>
                <h1 id="podcast-title">
                  Better Mind,
                  <span className={styles.accent}>the NESTRE podcast</span>
                </h1>
                <p className={styles.dek}>{HUB_INTRO}</p>
                <PlatformLinks />
              </div>
              <div className={styles.coverWrap}>
                <img
                  className={styles.cover}
                  src={COVER}
                  alt={COVER_ALT}
                  width={1600}
                  height={1600}
                />
              </div>
            </div>
            <dl className={styles.facts}>
              {KEY_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`${styles.band} ${styles.navy}`} aria-labelledby="latest-title">
          <div className="wrap">
            <p className={styles.kicker}>Latest episode</p>
            <article className={styles.feature}>
              <Link
                href={episodePath(latest)}
                className={styles.featureMedia}
                aria-label={latest.title}
              >
                <img src={thumbSrc(latest)} alt="" width={1280} height={720} />
              </Link>
              <div className={styles.featureCopy}>
                <p className={styles.meta}>
                  Season {latest.season} · Episode {latest.episode} · {formatDate(latest.date)} ·{' '}
                  {formatDuration(latest.durationSec)}
                </p>
                <h2 id="latest-title">
                  <Link href={episodePath(latest)}>{latest.title}</Link>
                </h2>
                {latest.guest ? <p className={styles.about}>With {latest.guest}</p> : null}
                <p className={styles.about}>{latest.about}</p>
                <Link className={`btn aqua ${styles.listenBtn}`} href={episodePath(latest)}>
                  Listen <ArrowIcon />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className={`${styles.band} ${styles.navy}`} aria-labelledby="start-title">
          <div className="wrap">
            <h2 id="start-title">Start here</h2>
            <div className={styles.startGrid}>
              {START_HERE.map((item) => (
                <Link key={item.href} href={item.href} className={styles.startCard}>
                  <p className={styles.prompt}>{item.prompt}</p>
                  <strong>{item.title}</strong>
                </Link>
              ))}
            </div>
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

        <section className={styles.band} aria-label="About Better Mind">
          <div className="wrap">
            <div className={styles.aboutGrid}>
              {ABOUT.map((item) => (
                <div key={item.title}>
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                </div>
              ))}
              <div>
                <h2>How does the podcast connect to NESTRE?</h2>
                <p>
                  NESTRE trains cognitive performance. Better Mind is where the team talks about the
                  mindset side of that work in plain language. If you want to understand how your
                  own mind prefers to work, a{' '}
                  <Link href="/book-a-consultation">NESTRE consultation</Link> is the place to
                  start.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.band} ${styles.tight}`} aria-labelledby="faq-title">
          <div className="wrap">
            <h2 id="faq-title">FAQ</h2>
            <div className={styles.faq}>
              {FAQS.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          className={`${styles.band} ${styles.navy} ${styles.cta}`}
          aria-labelledby="cta-title"
        >
          <div className="wrap">
            <h2 id="cta-title">Ready for more?</h2>
            <div className="btns">
              <Link className="btn aqua" href="/book-a-consultation">
                Book your NESTRE consultation <ArrowIcon />
              </Link>
              <Link className="btn outline" href="/the-app">
                Get the NESTRE app <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
