import type { Round } from './types.ts'

const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })

/** Splits into user-visible characters, so that e.g. 👨‍👩‍👧 counts as one. */
export function splitEmojis(text: string): string[] {
  return [...segmenter.segment(text)]
    .map((s) => s.segment)
    .filter((s) => s.trim() !== '')
}

/** Describes every clue that does not have one or two emojis. */
export function findProblems(rounds: Round[]): string[] {
  if (rounds.length === 0) return ['The song list is empty']
  return rounds.flatMap((round) => {
    const clues: [string, string][] = round.songs
      ? round.songs.map((song) => [song.title, song.emojis])
      : [
          ['artist', round.artistEmojis],
          [round.song.title, round.song.emojis],
        ]
    return clues.flatMap(([name, emojis]) => {
      const count = splitEmojis(emojis).length
      return count === 1 || count === 2
        ? []
        : [`${round.artist} (${name}): needs 1 or 2 emojis, has ${count}`]
    })
  })
}
