import type { MediaItem } from "./types.ts"
import MediaCard from "./MediaCard.tsx"
import styles from "./Shelf.module.css"

type ShelfProps = {
  mediaItems: MediaItem[]
}

function Shelf({ mediaItems }: ShelfProps) {
  return (
    <div className={styles.shelf}>
      {mediaItems.map((item) => (
        <MediaCard key={item.id} mediaItem={item} />
      ))}
    </div>
  )
}

export default Shelf
