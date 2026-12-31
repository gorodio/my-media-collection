import type { MediaItem } from "./types.ts"
import MediaCard from "./MediaCard.tsx"
import styles from "./Shelf.module.css"

type ShelfProps = {
  mediaItems: MediaItem[],
  selectedId: number | null,
  setSelectedId: (id: number | null) => void
}

function Shelf({ mediaItems, selectedId, setSelectedId }: ShelfProps) {
  return (
    <div className={styles.shelf}>
      {mediaItems.map((item) => (
        <MediaCard key={item.id} mediaItem={item} isOpen={item.id === selectedId} setSelectedId={setSelectedId} />
      ))}
    </div>
  )
}

export default Shelf
