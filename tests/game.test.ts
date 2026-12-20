import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findProblems, splitEmojis } from '../src/emojis.ts'
import { deal, initialGame, step, type Input } from '../src/game.ts'
import { readPads } from '../src/input.ts'
import { rounds } from '../src/songs.ts'

const slots = [2, 0, 1].map((song) => ({ song, yearFirst: false }))

const play = (...inputs: Input[]) =>
  inputs.reduce((game, input) => step(game, input, () => slots), initialGame)

test('the song list is valid', () => {
  assert.deepEqual(findProblems(rounds), [])
})

test('composite emojis count as one', () => {
  assert.equal(splitEmojis('👨‍👩‍👧 ☀️').length, 2)
  assert.equal(splitEmojis('🇬🇧7️⃣👍🏽').length, 3)
})

test('too many or missing emojis are reported', () => {
  const song = { title: 'T', emojis: '🎄🎄🎄', year: 2000 }
  const round = { artist: 'A', artistEmojis: '', country: 'C', genre: 'G', song }
  assert.equal(findProblems([round]).length, 2)
})

test('shuffling keeps every song', () => {
  assert.deepEqual(
    deal(50)
      .map((slot) => slot.song)
      .sort((a, b) => a - b),
    Array.from({ length: 50 }, (_, i) => i),
  )
})

test('any input starts the game', () => {
  assert.equal(play('other').screen, 'round')
})

test('confirm reveals, then advances', () => {
  assert.equal(play('other', 'confirm').shown[0].answer, true)
  const game = play('other', 'confirm', 'confirm')
  assert.equal(game.position, 1)
  assert.equal(game.shown[1].answer, false)
})

test('hints appear one by one without revealing the answer', () => {
  assert.deepEqual(play('other', 'down').shown[0], { hints: 1, answer: false })
  assert.deepEqual(play('other', 'down', 'down').shown[0], { hints: 2, answer: false })
  const all: Input[] = ['other', 'down', 'down', 'down', 'down', 'down']
  assert.deepEqual(play(...all).shown[0], { hints: 4, answer: false })
})

test('hints can be removed again, but not while the answer is showing', () => {
  assert.equal(play('other', 'down', 'down', 'up').shown[0].hints, 1)
  assert.equal(play('other', 'up').shown[0].hints, 0)
  assert.equal(play('other', 'down', 'confirm', 'up').shown[0].hints, 1)
  assert.equal(play('other', 'down', 'confirm', 'down').shown[0].hints, 1)
})

test('back undoes one step at a time', () => {
  const back = play('other', 'confirm', 'confirm', 'back')
  assert.equal(back.position, 0)
  assert.equal(back.shown[0].answer, true)
  assert.equal(play('other', 'confirm', 'confirm', 'back', 'back').shown[0].answer, false)
  assert.equal(play('other', 'back').position, 0)
})

test('the game ends after the last round, and can go back or restart', () => {
  const skip: Input[] = ['other', 'right', 'right', 'right']
  assert.equal(play(...skip).screen, 'end')
  assert.equal(play(...skip, 'back').screen, 'round')
  assert.equal(play(...skip, 'back').position, 2)
  assert.equal(play(...skip, 'confirm').position, 0)
})

test('the start screen resumes or starts a new game', () => {
  const pause: Input[] = ['other', 'right', 'down', 'home']
  const playing = play('other', 'right', 'down')
  assert.equal(play(...pause).screen, 'start')
  assert.deepEqual(play(...pause, 'back'), playing)
  assert.deepEqual(play(...pause, 'home'), playing)
  assert.deepEqual(play(...pause, 'right', 'other'), play(...pause))
  assert.deepEqual(play(...pause, 'confirm'), play('other'))
})

test('home after the last round goes to a fresh start screen', () => {
  assert.deepEqual(play('other', 'right', 'right', 'right', 'home'), initialGame)
})

const pad = (...pressed: number[]) => [
  null,
  { index: 1, buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: pressed.includes(i) })) },
]

test('holding a button counts once', () => {
  const held = new Map()
  assert.deepEqual(readPads(pad(0), held, true), ['confirm'])
  assert.deepEqual(readPads(pad(0), held, false), [])
  assert.deepEqual(readPads(pad(), held, false), [])
  assert.deepEqual(readPads(pad(0, 12), held, false), ['confirm', 'up'])
})

test('the press that reconnects a controller mid-game is ignored', () => {
  const held = new Map()
  readPads(pad(), held, true)
  readPads([null, null], held, false)
  assert.deepEqual(readPads(pad(0), held, false), [])
  assert.deepEqual(readPads(pad(), held, false), [])
  assert.deepEqual(readPads(pad(0), held, false), ['confirm'])
})
