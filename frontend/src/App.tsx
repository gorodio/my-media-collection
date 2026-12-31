import styles from "./App.module.css"
import { sampleItems } from "./data.ts"
import Shelf from "./Shelf.tsx"

function App() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>My Media Collection</h1>
      <p className={styles.subtitle}>{sampleItems.length} items in collection</p>
      <Shelf mediaItems={sampleItems} />
    </main>
  )
}

export default App
