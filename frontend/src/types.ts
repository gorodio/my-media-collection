export type Game = {
  id: number
  title: string
  platform: string
  ownership: Ownership
  mediaType: "game"
  status: Status
}

export type Movie = {
  id: number
  title: string
  director: string
  ownership: Ownership
  mediaType: "movie"
  status: Status
}

export type Book = {
  id: number
  title: string
  author: string
  ownership: Ownership
  mediaType: "book"
  status: Status
}

export type Music = {
  id: number
  title: string
  artist: string
  ownership: Ownership
  mediaType: "music"
  status: Status
}

export type Ownership = "physical" | "digital" | "both" | "none"
export type Status = "completed" | "in progress" | "backlog"
export type MediaItem = Game | Movie | Book | Music
