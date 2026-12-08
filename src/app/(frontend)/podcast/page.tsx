import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowIcon } from '@/components/ArrowIcon'
import { abs, ogFor, pageTitle, siteGraph } from '@/lib/seo'
import {
  ABOUT,
  COVER,
  COVER_ALT,
  EPISODES,
  EPISODES_PATH,
  FAQS,
  HERO_POSTER,
  HERO_VIDEO,
  HUB_DESCRIPTION,
  HUB_PATH,
  HUB_TITLE,
  hubGraph,
  jsonLd,
} from '@/lib/podcast'
import { EpisodeCard, PlatformLinks } from './ui'
import { EpisodeCarousel } from './EpisodeCarousel'
import styles from './podcast.module.css'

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
        <section className={`hero ${styles.videoHero}`} aria-labelledby="podcast-title">
          <div className="bg">
            <video
              src={HERO_VIDEO}
              poster={HERO_POSTER}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden
            />
          </div>
          <div className="grad" />
          <div className="wrap inner">
            <h1 id="podcast-title">The Better Mind Podcast</h1>
            <p className="subhead">Powered by NESTRE</p>
            <PlatformLinks />
          </div>
          <a href="#next" className="hero-more hero-scroll" aria-label="Scroll to next section">
            <span>Scroll</span>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </a>
        </section>

        <section id="next" className={styles.intro} aria-label="About the podcast">
          <div className="wrap">
            <p className={styles.introText}>
              The Better Mind Podcast was created to help people make better sense of their world
              and their lived experiences.
            </p>
            <p className={styles.introTag}>Come curious, leave reframed.</p>
          </div>
        </section>

        <section className={`${styles.band} ${styles.navy}`} aria-labelledby="episodes-title">
          <div className="wrap">
            <div className={styles.railHead}>
              <h2 id="episodes-title">Our Episodes</h2>
              <Link className={styles.viewAll} href={EPISODES_PATH}>
                View All Episodes <ArrowIcon />
              </Link>
            </div>
            <EpisodeCarousel label="Better Mind episodes">
              {EPISODES.map((ep) => (
                <div key={ep.slug} className={styles.slide}>
                  <EpisodeCard ep={ep} />
                </div>
              ))}
            </EpisodeCarousel>
          </div>
        </section>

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
