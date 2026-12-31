import { useState } from "react"
import styles from "./App.module.css"
import { sampleItems } from "./data.ts"
import Shelf from "./Shelf.tsx"

function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null)

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>My Media Collection</h1>
      <p className={styles.subtitle}>{sampleItems.length} items in collection</p>
      <Shelf mediaItems={sampleItems} selectedId={selectedId} setSelectedId={setSelectedId} />
    </main>
  )
}

export default App
