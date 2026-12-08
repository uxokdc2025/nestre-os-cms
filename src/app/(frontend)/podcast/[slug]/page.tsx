import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { abs, ogFor, siteGraph } from '@/lib/seo'
import {
  EDUCATION_NOTE,
  EPISODES,
  EPISODES_PATH,
  buzzsproutPlayer,
  embedUrl,
  episodeDescription,
  episodeGraph,
  episodePath,
  formatDate,
  formatDuration,
  getEpisode,
  jsonLd,
  neighbors,
  thumbSrc,
  watchUrl,
} from '@/lib/podcast'
import { AudioPlayer, Notes, PlatformLinks } from '../ui'
import styles from '../podcast.module.css'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return EPISODES.map((ep) => ({ slug: ep.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const ep = getEpisode(slug)
  if (!ep) return { title: 'Episode not found' }
  const title = `${ep.title} | Better Mind Podcast`
  const description = episodeDescription(ep)
  const path = episodePath(ep)
  return {
    title,
    description,
    alternates: { canonical: abs(path) },
    openGraph: {
      ...ogFor(path, title, description),
      images: [{ url: thumbSrc(ep), width: 1280, height: 720, alt: ep.title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [thumbSrc(ep)] },
  }
}

export default async function EpisodePage({ params }: Props) {
  const { slug } = await params
  const ep = getEpisode(slug)
  if (!ep) notFound()
  const { newer, older } = neighbors(ep.slug)
  const embed = embedUrl(ep)
  const audioEmbed = embed ? null : buzzsproutPlayer(ep.enclosure)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteGraph())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(episodeGraph(ep))} />
      <main id="main" className={styles.page}>
        <section className={styles.epHero}>
          <div className="wrap">
            <Link href={EPISODES_PATH} className={styles.back}>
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
              All episodes
            </Link>
            <p className={`${styles.kicker} ${styles.epKicker}`}>
              {ep.season === 2
                ? 'Season 2 · The G.O.A.T. Series'
                : 'Season 1 · mindset conversations'}
              <span className={styles.epNum}> · Episode {ep.episode}</span>
            </p>
            <h1>{ep.title}</h1>
            <ul className={styles.epMeta}>
              <li>
                <time dateTime={ep.date}>{formatDate(ep.date)}</time>
              </li>
              <li>{formatDuration(ep.durationSec)}</li>
              <li>Dr. Tommy Shavers and Chloe DeLuca</li>
              {ep.guest ? <li>With {ep.guest}</li> : null}
            </ul>
            <div className={styles.player}>
              {embed ? (
                <div className={styles.frame}>
                  <iframe
                    name="bettermind-player"
                    src={embed}
                    title={ep.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              ) : audioEmbed ? (
                <div className={styles.audioFrame}>
                  <iframe src={audioEmbed} title={`Audio player for ${ep.title}`} loading="lazy" />
                </div>
              ) : (
                <div className={styles.audioFrame}>
                  <AudioPlayer src={ep.enclosure} title={ep.title} />
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="wrap">
          <div className={styles.columns}>
            <div>
              <Notes blocks={ep.notes} />
              <p className={styles.note}>{EDUCATION_NOTE}</p>
            </div>
            <aside className={styles.side}>
              <section className={styles.panel} aria-labelledby="listen-heading">
                <h2 id="listen-heading">Listen</h2>
                <PlatformLinks youtube={ep.youtubeId ? watchUrl(ep) : undefined} tone="light" />
                {embed ? <AudioPlayer src={ep.enclosure} title={ep.title} /> : null}
              </section>
              {ep.chapters?.length ? (
                <section
                  className={`${styles.panel} ${styles.chapters}`}
                  aria-labelledby="chapters-heading"
                >
                  <h2 id="chapters-heading">Chapters</h2>
                  <ol>
                    {ep.chapters.map((chapter) => (
                      <li key={`${chapter.seconds}-${chapter.title}`}>
                        {ep.youtubeId ? (
                          <a
                            href={`https://www.youtube-nocookie.com/embed/${ep.youtubeId}?rel=0&start=${chapter.seconds}`}
                            target="bettermind-player"
                          >
                            <time>{chapter.time}</time>
                            <span>{chapter.title}</span>
                          </a>
                        ) : (
                          <span className={styles.chapterRow}>
                            <time>{chapter.time}</time>
                            <span>{chapter.title}</span>
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}
            </aside>
          </div>

          <nav className={styles.pager} aria-label="More episodes">
            {older ? (
              <Link href={episodePath(older)}>
                <span>Previous episode</span>
                <strong>{older.title}</strong>
              </Link>
            ) : (
              <span className={styles.pagerSpacer} />
            )}
            {newer ? (
              <Link href={episodePath(newer)} className={styles.next}>
                <span>Next episode</span>
                <strong>{newer.title}</strong>
              </Link>
            ) : null}
          </nav>
        </div>
      </main>
    </>
  )
}
