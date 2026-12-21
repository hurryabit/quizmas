export interface Song {
  title: string
  emojis: string
}

interface RoundBase {
  artist: string
  /** From 1 (easy) to 9 (hard). Easier rounds tend to come first. */
  difficulty: number
  /** Up to 5 hints, shown one by one in this order. The artist's name comes after them. */
  hints: string[]
}

export interface ArtistAndSongRound extends RoundBase {
  artistEmojis: string
  song: Song
  songs?: never
}

export interface TwoSongsRound extends RoundBase {
  songs: [Song, Song]
  artistEmojis?: never
  song?: never
}

export type Round = ArtistAndSongRound | TwoSongsRound

export interface Group {
  name: string
  rounds: Round[]
  /**
   * Hides the group unless the link names this word, like `?unlock=robert`. It keeps
   * the group out of other games, but anyone can still find it in the code.
   */
  unlock?: string
}
