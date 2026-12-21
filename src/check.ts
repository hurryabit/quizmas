// Checks the song file. songs.schema.json describes the same rules for editors
// and agents, except for counting emojis, which a schema cannot do. Keep the two
// in step: the tests check that they agree.

import { splitEmojis } from './emojis.ts'
import { MAX_HINTS } from './game.ts'

type Fields = Record<string, unknown>

const isObject = (value: unknown): value is Fields =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''

const show = (value: unknown) => JSON.stringify(value) ?? String(value)

function unknownFields(fields: Fields, known: string[], where: string): string[] {
  return Object.keys(fields)
    .filter((key) => !known.includes(key))
    .map((key) => `${where}: unknown field \`${key}\``)
}

function textProblems(fields: Fields, key: string, where: string): string[] {
  return isText(fields[key]) ? [] : [`${where}: \`${key}\` must be text, is ${show(fields[key])}`]
}

function emojiProblems(fields: Fields, key: string, where: string): string[] {
  const emojis = fields[key]
  if (typeof emojis !== 'string') return [`${where}: \`${key}\` must be text, is ${show(emojis)}`]
  const count = splitEmojis(emojis).length
  return count === 1 || count === 2 ? [] : [`${where}: \`${key}\` needs 1 or 2 emojis, has ${count}`]
}

function songProblems(song: unknown, where: string): string[] {
  if (!isObject(song)) return [`${where}: must be an object with \`title\` and \`emojis\``]
  const at = isText(song.title) ? `${where} (${song.title})` : where
  return [
    ...unknownFields(song, ['title', 'emojis'], at),
    ...textProblems(song, 'title', at),
    ...emojiProblems(song, 'emojis', at),
  ]
}

function roundProblems(round: unknown, group: string, index: number): string[] {
  if (!isObject(round)) return [`${group} › round ${index + 1}: must be an object`]
  const at = `${group} › ${isText(round.artist) ? round.artist : `round ${index + 1}`}`
  const { difficulty, hints } = round
  const problems = [
    ...unknownFields(round, ['artist', 'artistEmojis', 'difficulty', 'hints', 'song', 'songs'], at),
    ...textProblems(round, 'artist', at),
    ...(Number.isInteger(difficulty) && (difficulty as number) >= 1 && (difficulty as number) <= 9
      ? []
      : [`${at}: \`difficulty\` must be a whole number from 1 to 9, is ${show(difficulty)}`]),
  ]
  if (!Array.isArray(hints)) {
    problems.push(`${at}: \`hints\` must be a list of texts, is ${show(hints)}`)
  } else {
    if (hints.length > MAX_HINTS) problems.push(`${at}: has ${hints.length} hints, at most ${MAX_HINTS} fit`)
    if (!hints.every(isText)) problems.push(`${at}: every hint must be text, and not empty`)
  }

  if ('songs' in round) {
    if ('artistEmojis' in round || 'song' in round) {
      problems.push(`${at}: has \`songs\`, so it must not have \`artistEmojis\` or \`song\``)
    }
    if (!Array.isArray(round.songs) || round.songs.length !== 2) {
      return [...problems, `${at}: \`songs\` must be a list of two songs`]
    }
    return problems.concat(round.songs.flatMap((song, i) => songProblems(song, `${at}, song ${i + 1}`)))
  }
  return problems.concat(
    emojiProblems(round, 'artistEmojis', at),
    songProblems(round.song, `${at}, song`),
  )
}

function groupProblems(group: unknown, where: string): string[] {
  if (!isObject(group)) return [`${where}: must be an object with \`name\` and \`rounds\``]
  const at = isText(group.name) ? group.name : where
  const problems = [
    ...unknownFields(group, ['name', 'rounds', 'unlock'], at),
    ...textProblems(group, 'name', at),
    ...('unlock' in group && !(typeof group.unlock === 'string' && /^[a-z0-9-]+$/.test(group.unlock))
      ? [`${at}: \`unlock\` must be lower-case letters, digits and dashes, is ${show(group.unlock)}`]
      : []),
  ]
  if (!Array.isArray(group.rounds) || group.rounds.length === 0) {
    return [...problems, `${at}: \`rounds\` must be a list with at least one round`]
  }
  return problems.concat(group.rounds.flatMap((round, i) => roundProblems(round, at, i)))
}

/**
 * Describes everything wrong with the song file, one problem per entry. When
 * there are none, the file holds a valid list of groups.
 */
export function findProblems(file: unknown): string[] {
  if (!isObject(file)) return ['The song file must be an object with `groups`']
  const problems = unknownFields(file, ['$schema', 'groups'], 'The song file')
  if (!Array.isArray(file.groups) || file.groups.length === 0) {
    return [...problems, 'The song file: `groups` must be a list with at least one group']
  }
  return problems.concat(file.groups.flatMap((group, i) => groupProblems(group, `Group ${i + 1}`)))
}
