export interface Song {
  title: string
  emojis: string
  year: number
}

interface RoundBase {
  artist: string
  country: string
  genre: string
  /** From 1 (easy) to 9 (hard). Easier rounds tend to come first. */
  difficulty: number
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
}
