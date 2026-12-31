import type { MediaItem } from "./types.ts"
import styles from "./MediaCard.module.css"

type MediaCardProps = {
  mediaItem: MediaItem,
  isOpen: boolean,
  setSelectedId: (id: number | null) => void
}

function specificMediaInfo(mediaItem: MediaItem): string {
  switch (mediaItem.mediaType) {
    case "game":
      return `Platform: ${mediaItem.platform}`
    case "movie":
      return `Director: ${mediaItem.director}`
    case "book":
      return `Author: ${mediaItem.author}`
    case "music":
      return `Artist: ${mediaItem.artist}`
  }
}

function MediaCard({ mediaItem, isOpen, setSelectedId }: MediaCardProps) {
  if (isOpen) {
    return (
      <button className={`${styles.card} ${styles[mediaItem.mediaType]} ${styles.open}`} onClick={() => setSelectedId(null)} aria-expanded={isOpen}>
        <span>Title: {mediaItem.title}</span>
        <span>Status: {mediaItem.status}</span>
        <span>Ownership: {mediaItem.ownership}</span>
        <span>{specificMediaInfo(mediaItem)}</span>
      </button>
    )
  } else {
    return (
      <button className={`${styles.card} ${styles[mediaItem.mediaType]} ${styles.closed}`} onClick={() => setSelectedId(mediaItem.id)} aria-expanded={isOpen}>
        <span className={styles["vertical-title"]}>{mediaItem.title}</span>
      </button>
    )
  }
}

export default MediaCard
