import assert from 'node:assert/strict'
import { test } from 'node:test'
import { identifyController } from '../src/devices.ts'
import { findProblems, splitEmojis } from '../src/emojis.ts'
import { DIFFICULTY_SPREAD, deal, initialGame, step, tapRow, type Input } from '../src/game.ts'
import { readPads } from '../src/input.ts'
import { groups } from '../src/songs.ts'

/** Two rounds with three hints each, then the artist, and one with only the artist. */
const slots = [2, 0, 1].map((round, i) => ({ group: 0, round, hints: i < 2 ? 4 : 1 }))

/** Rounds with these difficulties and no hints, for dealing. */
const rounds = (...difficulties: number[]) => difficulties.map((difficulty) => ({ difficulty, hints: [] }))

/** Opens the picker with all groups ticked, wraps up to the start button and presses it. */
const start: Input[] = ['other', 'up', 'confirm']

const play = (...inputs: Input[]) =>
  inputs.reduce((game, input) => step(game, input, () => slots), initialGame(3))

test('the song list is valid', () => {
  assert.deepEqual(findProblems(groups), [])
})

test('composite emojis count as one', () => {
  assert.equal(splitEmojis('👨‍👩‍👧 ☀️').length, 2)
  assert.equal(splitEmojis('🇬🇧7️⃣👍🏽').length, 3)
})

test('too many or missing emojis are reported', () => {
  const song = { title: 'T', emojis: '🎄🎄🎄' }
  const round = { artist: 'A', artistEmojis: '', difficulty: 10, hints: ['EN'], song }
  assert.equal(findProblems([{ name: 'N', rounds: [round] }]).length, 3)
  assert.equal(findProblems([{ name: 'N', rounds: [] }]).length, 1)
  const fine = { ...round, artistEmojis: '🎄', song: { ...song, emojis: '🎄' } }
  assert.deepEqual(findProblems([{ name: 'N', rounds: [{ ...fine, difficulty: 1 }] }]), [])
  assert.equal(findProblems([{ name: 'N', rounds: [{ ...fine, difficulty: 0 }] }]).length, 1)
})

test('at most five hints are allowed, and none may be empty', () => {
  const song = { title: 'T', emojis: '🎄' }
  const round = { artist: 'A', artistEmojis: '🎄', difficulty: 5, song }
  const check = (hints: string[]) => findProblems([{ name: 'N', rounds: [{ ...round, hints }] }])
  assert.deepEqual(check([]), [])
  assert.deepEqual(check(['1', '2', '3', '4', '5']), [])
  assert.equal(check(['1', '2', '3', '4', '5', '6']).length, 1)
  assert.equal(check(['EN', ' ']).length, 1)
})

test('the deck has every round of the picked groups once', () => {
  const deck = deal([rounds(3, 9), rounds(3, 4, 5, 6, 7), rounds(5, 5, 5)], [true, false, true])
  assert.deepEqual(deck.map((slot) => `${slot.group}:${slot.round}`).sort(), [
    '0:0',
    '0:1',
    '2:0',
    '2:1',
    '2:2',
  ])
})

test('easier rounds come earlier, give or take the spread', () => {
  const levels = [3, 4, 5, 6, 7, 8, 9]
  for (let run = 0; run < 20; run++) {
    const deck = deal([rounds(...levels.flatMap((level) => [level, level, level]))], [true])
    const seen = deck.map((slot) => levels[Math.floor(slot.round / 3)])
    for (let i = 0; i < seen.length; i++) {
      for (let j = i + 1; j < seen.length; j++) {
        assert.ok(seen[i] - seen[j] < DIFFICULTY_SPREAD, `${seen[i]} before ${seen[j]}`)
      }
    }
  }
})

test('any input opens the picker with every group ticked', () => {
  assert.equal(play('other').screen, 'pick')
  assert.deepEqual(play('other').picked, [true, true, true])
  assert.equal(play(...start).screen, 'round')
})

test('groups can be ticked and unticked', () => {
  const first: Input[] = ['other', 'down', 'confirm']
  assert.deepEqual(play(...first, 'down', 'confirm').picked, [false, false, true])
  assert.deepEqual(play(...first, 'confirm').picked, [true, true, true])
})

test('the first row ticks or unticks all groups', () => {
  assert.deepEqual(play('other', 'confirm').picked, [false, false, false])
  assert.deepEqual(play('other', 'confirm', 'confirm').picked, [true, true, true])
  const some: Input[] = ['other', 'down', 'confirm', 'up']
  assert.deepEqual(play(...some, 'confirm').picked, [true, true, true])
})

test('tapping a row ticks it, and tapping start starts the game', () => {
  const picking = play('other')
  const tap = (game: ReturnType<typeof play>, row: number) => tapRow(game, row, () => slots)
  assert.deepEqual(tap(picking, 2).picked, [true, false, true])
  assert.equal(tap(picking, 2).cursor, 2)
  assert.deepEqual(tap(picking, 0).picked, [false, false, false])
  assert.equal(tap(tap(picking, 0), 4).screen, 'pick')
  const started = tap(tap(picking, 2), 4)
  assert.equal(started.screen, 'round')
  assert.deepEqual(started.picked, [true, false, true])
})

test('right jumps to the start button, and left goes back', () => {
  const jump: Input[] = ['other', 'down', 'down', 'right']
  assert.equal(play(...jump).cursor, 4)
  assert.equal(play(...jump, 'right', 'left').cursor, 2)
  assert.equal(play(...jump, 'left', 'left').cursor, 2)
  assert.equal(play(...jump, 'confirm').screen, 'round')
  assert.equal(play('other', 'up', 'left').cursor, 0)
})

test('a game needs at least one group', () => {
  const none: Input[] = ['other', 'confirm', 'up']
  assert.equal(play(...none, 'confirm').screen, 'pick')
  assert.equal(play(...none, 'up', 'confirm', 'down', 'confirm').screen, 'round')
})

test('the choice of groups is kept for the next game', () => {
  const game = play(
    ...(['other', 'down', 'confirm', 'up', 'up', 'confirm'] as const),
    ...(['right', 'right', 'right', 'confirm'] as const),
  )
  assert.equal(game.screen, 'pick')
  assert.deepEqual(game.picked, [false, true, true])
})

test('confirm reveals, then advances', () => {
  assert.equal(play(...start, 'confirm').shown[0].answer, true)
  const game = play(...start, 'confirm', 'confirm')
  assert.equal(game.position, 1)
  assert.equal(game.shown[1].answer, false)
})

test('hints appear one by one without revealing the answer', () => {
  assert.deepEqual(play(...start, 'down').shown[0], { hints: 1, answer: false })
  assert.deepEqual(play(...start, 'down', 'down').shown[0], { hints: 2, answer: false })
  const all: Input[] = [...start, 'down', 'down', 'down', 'down', 'down', 'down']
  assert.deepEqual(play(...all).shown[0], { hints: 4, answer: false })
  assert.deepEqual(play(...all, 'up', 'up').shown[0], { hints: 2, answer: false })
})

test('each round has its own number of hints', () => {
  const last: Input[] = [...start, 'right', 'right']
  assert.equal(play(...last, 'down', 'down').shown[2].hints, 1)
  const deck = deal([[{ difficulty: 5, hints: ['EN', 'Pop'] }]], [true])
  assert.equal(deck[0].hints, 3)
})

test('hints can be removed again, but not while the answer is showing', () => {
  assert.equal(play(...start, 'down', 'down', 'up').shown[0].hints, 1)
  assert.equal(play(...start, 'up').shown[0].hints, 0)
  assert.equal(play(...start, 'down', 'confirm', 'up').shown[0].hints, 1)
  assert.equal(play(...start, 'down', 'confirm', 'down').shown[0].hints, 1)
})

test('back undoes one step at a time', () => {
  const back = play(...start, 'confirm', 'confirm', 'back')
  assert.equal(back.position, 0)
  assert.equal(back.shown[0].answer, true)
  assert.equal(play(...start, 'confirm', 'confirm', 'back', 'back').shown[0].answer, false)
  assert.equal(play(...start, 'back').position, 0)
})

test('the game ends after the last round, and can go back or restart', () => {
  const skip: Input[] = [...start, 'right', 'right', 'right']
  assert.equal(play(...skip).screen, 'end')
  assert.equal(play(...skip, 'back').screen, 'round')
  assert.equal(play(...skip, 'back').position, 2)
  assert.equal(play(...skip, 'confirm').screen, 'pick')
  assert.deepEqual(play(...skip, 'confirm', 'back'), initialGame(3))
})

test('the start screen resumes or starts a new game', () => {
  const pause: Input[] = [...start, 'right', 'down', 'home']
  const playing = play(...start, 'right', 'down')
  assert.equal(play(...pause).screen, 'start')
  assert.deepEqual(play(...pause, 'back'), playing)
  assert.deepEqual(play(...pause, 'home'), playing)
  assert.deepEqual(play(...pause, 'right', 'other'), play(...pause))
  assert.equal(play(...pause, 'confirm').screen, 'pick')
  assert.deepEqual(play(...pause, 'confirm', 'back', 'back'), { ...playing, cursor: 0 })
  assert.deepEqual(play(...pause, 'confirm', 'up', 'confirm').shown, play(...start).shown)
})

test('home after the last round goes to a fresh start screen', () => {
  assert.deepEqual(play(...start, 'right', 'right', 'right', 'home'), initialGame(3))
})

const XBOX = 'Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 02fd)'
const PS3 = 'PLAYSTATION(R)3 Controller (STANDARD GAMEPAD Vendor: 054c Product: 0268)'

const pad = (index: number, id: string, ...pressed: number[]) => ({
  id,
  index,
  buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: pressed.includes(i) })),
})

test('the first press only detects the controller, and holding counts once', () => {
  const held = new Map()
  assert.deepEqual(readPads([null, pad(1, XBOX, 0)], held), [{ device: 'xbox', input: null }])
  assert.deepEqual(readPads([null, pad(1, XBOX, 0)], held), [])
  assert.deepEqual(readPads([null, pad(1, XBOX)], held), [])
  assert.deepEqual(readPads([null, pad(1, XBOX, 0, 12)], held), [
    { device: 'xbox', input: 'confirm' },
    { device: 'xbox', input: 'up' },
  ])
})

test('the press that reconnects a controller is ignored', () => {
  const held = new Map()
  readPads([pad(0, XBOX)], held)
  readPads([null], held)
  assert.deepEqual(readPads([pad(0, XBOX, 0)], held), [{ device: 'xbox', input: null }])
  assert.deepEqual(readPads([pad(0, XBOX)], held), [])
  assert.deepEqual(readPads([pad(0, XBOX, 0)], held), [{ device: 'xbox', input: 'confirm' }])
})

test('when several controllers show up, the one in use comes last', () => {
  assert.equal(readPads([pad(0, PS3, 3), pad(1, XBOX)], new Map()).at(-1)?.device, 'ps3')
  assert.equal(readPads([pad(0, PS3), pad(1, XBOX, 3)], new Map()).at(-1)?.device, 'xbox')
})

test('controllers are identified by number or name', () => {
  const ids = {
    [XBOX]: 'xbox',
    [PS3]: 'ps3',
    '54c-268-PLAYSTATION(R)3 Controller': 'ps3',
    'PLAYSTATION(R)3 Controller': 'ps3',
    'Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 09cc)': 'playstation',
    '054c-0ce6-DualSense Wireless Controller': 'playstation',
    'Pro Controller (STANDARD GAMEPAD Vendor: 057e Product: 2009)': 'nintendo',
    'Some Other Gamepad (Vendor: 1234 Product: 0268)': 'xbox',
    '': 'xbox',
  }
  for (const [id, device] of Object.entries(ids)) assert.equal(identifyController(id), device, id)
})
