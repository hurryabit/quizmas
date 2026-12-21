import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Group } from '../src/types.ts'
import { unlockedWords, visibleGroups } from '../src/unlock.ts'

/** A stand-in for localStorage. */
function memory(initial?: string) {
  const items = new Map<string, string>(initial ? [['quizmas-unlocked', initial]] : [])
  return {
    items,
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
    removeItem: (key: string) => void items.delete(key),
  }
}

test('?unlock=word unlocks groups, and is remembered', () => {
  const store = memory()
  assert.deepEqual(unlockedWords('?unlock=robert', store), new Set(['robert']))
  assert.deepEqual(unlockedWords('', store), new Set(['robert']), 'still unlocked without the link')
  assert.deepEqual(unlockedWords('?unlock=anna', store), new Set(['robert', 'anna']))
})

test('several words can be unlocked at once', () => {
  assert.deepEqual(unlockedWords('?unlock=robert&unlock=anna', memory()), new Set(['robert', 'anna']))
})

test('nothing is unlocked by default, and other parts of the link are ignored', () => {
  assert.deepEqual(unlockedWords('', memory()), new Set())
  assert.deepEqual(unlockedWords('', undefined), new Set())
  assert.deepEqual(unlockedWords('?robert&fbclid=abc&unlock=', memory()), new Set())
})

test('?lock forgets every unlocked word, before unlocking new ones', () => {
  const store = memory('["robert", "anna"]')
  assert.deepEqual(unlockedWords('?lock', store), new Set())
  assert.deepEqual(unlockedWords('', store), new Set())
  const again = memory('["robert", "anna"]')
  assert.deepEqual(unlockedWords('?lock&unlock=robert', again), new Set(['robert']))
  assert.deepEqual(unlockedWords('', again), new Set(['robert']))
})

test('a group may use lock as its word', () => {
  assert.deepEqual(unlockedWords('?unlock=lock', memory()), new Set(['lock']))
})

test('without storage, only the link counts', () => {
  const broken = {
    getItem: () => {
      throw new Error('blocked')
    },
    setItem: () => {},
    removeItem: () => {},
  }
  assert.deepEqual(unlockedWords('?unlock=robert', broken), new Set(['robert']))
  assert.deepEqual(unlockedWords('?unlock=robert', undefined), new Set(['robert']))
  assert.deepEqual(unlockedWords('', memory('not json')), new Set())
})

test('hidden groups only show when unlocked', () => {
  const groups = [{ name: 'A' }, { name: 'B', unlock: 'robert' }, { name: 'C', unlock: 'anna' }] as Group[]
  const names = (words: string[]) => visibleGroups(groups, new Set(words)).map((g) => g.name)
  assert.deepEqual(names([]), ['A'])
  assert.deepEqual(names(['robert']), ['A', 'B'])
  assert.deepEqual(names(['robert', 'anna']), ['A', 'B', 'C'])
})
