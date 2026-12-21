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

test('words in the link unlock groups, and are remembered', () => {
  const store = memory()
  assert.deepEqual(unlockedWords('?robert', store), new Set(['robert']))
  assert.deepEqual(unlockedWords('', store), new Set(['robert']), 'still unlocked without the link')
  assert.deepEqual(unlockedWords('?anna', store), new Set(['robert', 'anna']))
})

test('nothing is unlocked by default', () => {
  assert.deepEqual(unlockedWords('', memory()), new Set())
  assert.deepEqual(unlockedWords('', undefined), new Set())
})

test('?lock forgets every unlocked word', () => {
  const store = memory('["robert"]')
  assert.deepEqual(unlockedWords('?lock', store), new Set())
  assert.deepEqual(unlockedWords('', store), new Set())
})

test('without storage, only the link counts', () => {
  const broken = {
    getItem: () => {
      throw new Error('blocked')
    },
    setItem: () => {},
    removeItem: () => {},
  }
  assert.deepEqual(unlockedWords('?robert', broken), new Set(['robert']))
  assert.deepEqual(unlockedWords('?robert', undefined), new Set(['robert']))
  assert.deepEqual(unlockedWords('', memory('not json')), new Set())
})

test('hidden groups only show when unlocked', () => {
  const groups = [{ name: 'A' }, { name: 'B', unlock: 'robert' }, { name: 'C', unlock: 'anna' }] as Group[]
  const names = (words: string[]) => visibleGroups(groups, new Set(words)).map((g) => g.name)
  assert.deepEqual(names([]), ['A'])
  assert.deepEqual(names(['robert']), ['A', 'B'])
  assert.deepEqual(names(['robert', 'anna']), ['A', 'B', 'C'])
})
