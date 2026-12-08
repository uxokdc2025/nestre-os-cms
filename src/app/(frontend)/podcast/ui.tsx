import Link from 'next/link'
import {
  PODCAST_APPLE,
  PODCAST_SPOTIFY,
  PODCAST_YOUTUBE,
  type NoteBlock,
  type PodcastEpisode,
  formatDate,
  formatDuration,
  thumbSrc,
  watchUrl,
} from '@/lib/podcast'
import styles from './podcast.module.css'

function Icon({ name }: { name: 'apple' | 'spotify' | 'youtube' }) {
  if (name === 'spotify') {
    return (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden
      >
        <circle cx="12" cy="12" r="9.2" />
        <path d="M7.2 9.8c3.1-.8 6.4-.4 8.8 1.1M7.7 12.7c2.3-.6 4.8-.3 6.6.9M8.3 15.3c1.6-.4 3.4-.2 4.8.6" />
      </svg>
    )
  }
  if (name === 'youtube') {
    return (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden
      >
        <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
        <path d="M10.2 9.2v5.6l5-2.8z" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <circle cx="12" cy="10.2" r="2.1" />
      <path d="M12 2.8a9.2 9.2 0 0 0-4.4 17.3M12 2.8a9.2 9.2 0 0 1 4.4 17.3" />
      <path d="M9.2 15.4c0-1.6 1.2-2.5 2.8-2.5s2.8.9 2.8 2.5l-.7 4.4c-.15.9-1 1.2-2.1 1.2s-1.95-.3-2.1-1.2z" />
    </svg>
  )
}

export function PlatformLinks({
  youtube,
  tone = 'dark',
  youtubeLabel = 'Watch on YouTube',
}: {
  youtube?: string
  tone?: 'dark' | 'light'
  youtubeLabel?: string
}) {
  const links = [
    { label: 'Listen on Apple', href: PODCAST_APPLE, icon: 'apple' as const },
    { label: 'Listen on Spotify', href: PODCAST_SPOTIFY, icon: 'spotify' as const },
    { label: youtubeLabel, href: youtube || PODCAST_YOUTUBE, icon: 'youtube' as const },
  ]
  return (
    <div className={`${styles.platforms} ${tone === 'light' ? styles.light : ''}`}>
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
          <Icon name={link.icon} />
          {link.label}
        </a>
      ))}
    </div>
  )
}

export function EpisodeCard({ ep }: { ep: PodcastEpisode }) {
  return (
    <Link href={`/podcast/${ep.slug}`} className={styles.card}>
      <div className={styles.cardMedia}>
        <img src={thumbSrc(ep)} alt="" width={1280} height={720} />
        <span className={styles.badge}>
          S{ep.season} · E{ep.episode}
        </span>
      </div>
      <div className={styles.cardBody}>
        <p className={styles.meta}>
          {formatDate(ep.date)} · {formatDuration(ep.durationSec)}
        </p>
        <h3>{ep.title}</h3>
        <p className={styles.about}>{ep.about}</p>
      </div>
    </Link>
  )
}

export function Notes({ blocks }: { blocks: NoteBlock[] }) {
  return (
    <div className={styles.notes}>
      {blocks.map((block, i) =>
        'p' in block ? (
          <p key={i}>{block.p}</p>
        ) : (
          <ul key={i}>
            {block.ul.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ),
      )}
    </div>
  )
}

export function AudioPlayer({ src, title }: { src: string; title: string }) {
  return (
    <audio controls preload="none" src={src} aria-label={`Audio of ${title}`}>
      <a href={src}>Download the audio</a>
    </audio>
  )
}

export { watchUrl }
