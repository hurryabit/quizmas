import { MAX_HINTS } from './game.ts'
import type { Group, Round } from './types.ts'

const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })

/** Splits into user-visible characters, so that e.g. 👨‍👩‍👧 counts as one. */
export function splitEmojis(text: string): string[] {
  return [...segmenter.segment(text)]
    .map((s) => s.segment)
    .filter((s) => s.trim() !== '')
}

/**
 * Describes empty groups, every clue that does not have one or two emojis, and
 * rounds with a wrong difficulty, too many hints or an empty one.
 */
export function findProblems(groups: Group[]): string[] {
  if (groups.length === 0) return ['The song list is empty']
  return groups.flatMap((group) =>
    group.rounds.length === 0 ? [`${group.name}: has no songs`] : findClueProblems(group.rounds),
  )
}

function findClueProblems(rounds: Round[]): string[] {
  return rounds.flatMap((round) => {
    const clues: [string, string][] = round.songs
      ? round.songs.map((song) => [song.title, song.emojis])
      : [
          ['artist', round.artistEmojis],
          [round.song.title, round.song.emojis],
        ]
    const difficulty =
      Number.isInteger(round.difficulty) && round.difficulty >= 1 && round.difficulty <= 9
        ? []
        : [`${round.artist}: difficulty must be a whole number from 1 to 9, is ${round.difficulty}`]
    const hints = [
      ...(round.hints.length <= MAX_HINTS
        ? []
        : [`${round.artist}: has ${round.hints.length} hints, at most ${MAX_HINTS} fit`]),
      ...(round.hints.some((hint) => hint.trim() === '') ? [`${round.artist}: has an empty hint`] : []),
    ]
    return difficulty.concat(
      hints,
      clues.flatMap(([name, emojis]) => {
        const count = splitEmojis(emojis).length
        return count === 1 || count === 2
          ? []
          : [`${round.artist} (${name}): needs 1 or 2 emojis, has ${count}`]
      }),
    )
  })
}
