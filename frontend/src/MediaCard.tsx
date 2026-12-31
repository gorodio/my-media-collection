import type { MediaItem } from "./types.ts"
import styles from "./MediaCard.module.css"
import { useState } from "react"

type MediaCardProps = {
  mediaItem: MediaItem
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

function MediaCard({ mediaItem }: MediaCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (isOpen) {
    return (
      <button className={`${styles.card} ${styles[mediaItem.mediaType]} ${styles.open}`} onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
        <span>Title: {mediaItem.title}</span>
        <span>Status: {mediaItem.status}</span>
        <span>Ownership: {mediaItem.ownership}</span>
        <span>{specificMediaInfo(mediaItem)}</span>
      </button>
    )
  } else {
    return (
      <button className={`${styles.card} ${styles[mediaItem.mediaType]} ${styles.closed}`} onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
        <span className={styles["vertical-title"]}>{mediaItem.title}</span>
      </button>
    )
  }
}

export default MediaCard
