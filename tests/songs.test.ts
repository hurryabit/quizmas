import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Ajv } from 'ajv'
import { findProblems } from '../src/check.ts'
import { splitEmojis } from '../src/emojis.ts'
import schema from '../src/songs.schema.json' with { type: 'json' }
import { songFile } from '../src/songs.ts'

const matchesSchema = new Ajv({ allErrors: true }).compile(schema)

/** Whether the schema accepts the file; lists its errors when not, to explain a failure. */
function schemaErrors(file: unknown): string[] {
  return matchesSchema(file)
    ? []
    : (matchesSchema.errors ?? []).map((e) => `${e.instancePath || '/'} ${e.message}`)
}

const song = (title: string) => ({ title, emojis: '🎄' })
const artistAndSong = { artist: 'A', artistEmojis: '🎅', difficulty: 5, hints: ['EN'], song: song('S') }
const twoSongs = { artist: 'B', difficulty: 5, hints: [], songs: [song('S'), song('T')] }

/** A valid file with one round, changed by `change`. */
function fileWith(change: (round: Record<string, unknown>) => void, round: object = artistAndSong) {
  const copy = structuredClone(round) as Record<string, unknown>
  change(copy)
  return { $schema: './songs.schema.json', groups: [{ name: 'G', rounds: [copy] }] }
}

test('the song file is valid', () => {
  assert.deepEqual(findProblems(songFile), [])
  assert.deepEqual(schemaErrors(songFile), [])
})

const valid: [string, unknown][] = [
  ['an artist and a song', fileWith(() => {})],
  ['two songs', fileWith(() => {}, twoSongs)],
  ['no hints', fileWith((r) => (r.hints = []))],
  ['five hints', fileWith((r) => (r.hints = ['1', '2', '3', '4', '5']))],
  ['difficulty 1', fileWith((r) => (r.difficulty = 1))],
  ['difficulty 9', fileWith((r) => (r.difficulty = 9))],
  ['no $schema', { groups: [{ name: 'G', rounds: [artistAndSong] }] }],
  ['a hidden group', { groups: [{ name: 'G', rounds: [artistAndSong], unlock: 'robert-2' }] }],
]

const invalid: [string, unknown][] = [
  ['not an object', []],
  ['no groups', {}],
  ['an empty list of groups', { groups: [] }],
  ['an unknown top-level field', { groups: [{ name: 'G', rounds: [artistAndSong] }], extra: 1 }],
  ['a group without rounds', { groups: [{ name: 'G', rounds: [] }] }],
  ['a group without a name', { groups: [{ rounds: [artistAndSong] }] }],
  ['an empty group name', { groups: [{ name: ' ', rounds: [artistAndSong] }] }],
  ['an unknown group field', { groups: [{ name: 'G', rounds: [artistAndSong], id: 1 }] }],
  ['an empty unlock word', { groups: [{ name: 'G', rounds: [artistAndSong], unlock: '' }] }],
  ['an unlock word with capitals', { groups: [{ name: 'G', rounds: [artistAndSong], unlock: 'Robert' }] }],
  ['an unlock word with a space', { groups: [{ name: 'G', rounds: [artistAndSong], unlock: 'for robert' }] }],
  ['an unlock flag', { groups: [{ name: 'G', rounds: [artistAndSong], unlock: true }] }],
  ['a round that is not an object', { groups: [{ name: 'G', rounds: ['A'] }] }],
  ['no artist', fileWith((r) => delete r.artist)],
  ['an empty artist', fileWith((r) => (r.artist = ''))],
  ['a misspelled field', fileWith((r) => ((r.hint = r.hints), delete r.hints))],
  ['no difficulty', fileWith((r) => delete r.difficulty)],
  ['difficulty 0', fileWith((r) => (r.difficulty = 0))],
  ['difficulty 10', fileWith((r) => (r.difficulty = 10))],
  ['a fractional difficulty', fileWith((r) => (r.difficulty = 4.5))],
  ['difficulty as text', fileWith((r) => (r.difficulty = '5'))],
  ['six hints', fileWith((r) => (r.hints = ['1', '2', '3', '4', '5', '6']))],
  ['an empty hint', fileWith((r) => (r.hints = ['EN', ' ']))],
  ['a number as a hint', fileWith((r) => (r.hints = [1984]))],
  ['hints as text', fileWith((r) => (r.hints = 'EN'))],
  ['no song', fileWith((r) => delete r.song)],
  ['no artist emojis', fileWith((r) => delete r.artistEmojis)],
  ['a song without emojis', fileWith((r) => (r.song = { title: 'S' }))],
  ['a song without a title', fileWith((r) => (r.song = { emojis: '🎄' }))],
  ['an unknown song field', fileWith((r) => (r.song = { ...song('S'), year: 1984 }))],
  ['a song and songs', fileWith((r) => (r.songs = twoSongs.songs))],
  ['artist emojis with two songs', fileWith((r) => (r.artistEmojis = '🎅'), twoSongs)],
  ['one of two songs', fileWith((r) => (r.songs = [song('S')]), twoSongs)],
  ['three songs', fileWith((r) => (r.songs = [song('S'), song('T'), song('U')]), twoSongs)],
]

test('the check and the schema accept the same valid files', () => {
  for (const [name, file] of valid) {
    assert.deepEqual(findProblems(file), [], name)
    assert.deepEqual(schemaErrors(file), [], name)
  }
})

test('the check and the schema reject the same broken files', () => {
  for (const [name, file] of invalid) {
    assert.notDeepEqual(findProblems(file), [], `check accepts ${name}`)
    assert.notDeepEqual(schemaErrors(file), [], `schema accepts ${name}`)
  }
})

test('only the check counts emojis', () => {
  for (const emojis of ['', '🎄🎄🎄']) {
    const file = fileWith((r) => (r.artistEmojis = emojis))
    assert.deepEqual(findProblems(file), [`G › A: \`artistEmojis\` needs 1 or 2 emojis, has ${splitEmojis(emojis).length}`])
  }
  assert.deepEqual(findProblems(fileWith((r) => (r.song = { title: 'S', emojis: '🎄🎄🎄' }))), [
    'G › A, song (S): `emojis` needs 1 or 2 emojis, has 3',
  ])
})

test('problems name the group and the artist', () => {
  assert.deepEqual(findProblems(fileWith((r) => (r.difficulty = 10))), [
    'G › A: `difficulty` must be a whole number from 1 to 9, is 10',
  ])
  assert.deepEqual(findProblems(fileWith((r) => delete r.artist)), [
    'G › round 1: `artist` must be text, is undefined',
  ])
})

test('composite emojis count as one', () => {
  assert.equal(splitEmojis('👨‍👩‍👧 ☀️').length, 2)
  assert.equal(splitEmojis('🇬🇧7️⃣👍🏽').length, 3)
})
