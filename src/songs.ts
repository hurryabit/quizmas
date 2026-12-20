import type { Round } from './types.ts'

// The song list. Each entry is one round, and there are two kinds:
//
//   Artist + song:  artistEmojis and one `song`
//   Two songs:      no artistEmojis, and two `songs` by the same artist
//
// Every `emojis` / `artistEmojis` field takes one or two emojis.
// Country, genre and year are the extra hints.
// Run `npm test` after editing to check the list.

export const rounds: Round[] = [
  // Artist + song
  {
    artist: 'Queen', artistEmojis: '👑', country: 'UK', genre: 'Rock',
    song: { title: 'Bicycle Race', emojis: '🚲🏁', year: 1978 },
  },
  {
    artist: 'Eagles', artistEmojis: '🦅', country: 'USA', genre: 'Rock',
    song: { title: 'Hotel California', emojis: '🏨🌴', year: 1976 },
  },
  {
    artist: 'Wham!', artistEmojis: '💥', country: 'UK', genre: 'Pop',
    song: { title: 'Last Christmas', emojis: '🔙🎄', year: 1984 },
  },

  // Two songs
  {
    artist: 'The Beatles', country: 'UK', genre: 'Rock',
    songs: [
      { title: 'Yellow Submarine', emojis: '🟡🚢', year: 1966 },
      { title: 'Here Comes the Sun', emojis: '👉☀️', year: 1969 },
    ],
  },
  {
    artist: 'ABBA', country: 'Sweden', genre: 'Pop',
    songs: [
      { title: 'Dancing Queen', emojis: '💃👑', year: 1976 },
      { title: 'Money, Money, Money', emojis: '💰💰', year: 1976 },
    ],
  },
  {
    artist: 'Coldplay', country: 'UK', genre: 'Rock',
    songs: [
      { title: 'Yellow', emojis: '🟡', year: 2000 },
      { title: 'A Sky Full of Stars', emojis: '🌌⭐', year: 2014 },
    ],
  },
]
