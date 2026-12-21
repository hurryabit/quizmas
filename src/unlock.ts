import type { Group } from './types.ts'

const KEY = 'quizmas-unlocked'

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

/**
 * Which hidden groups to show. Words in the link, like `?unlock=robert` (which
 * can repeat), are remembered on this device, so that they survive adding the
 * game to the home screen, which drops them from the link. `?lock` first
 * forgets every remembered word. Anything else in the link is ignored.
 */
export function unlockedWords(search: string, store: Store | undefined): Set<string> {
  const params = new URLSearchParams(search)
  const words = params.getAll('unlock').filter((word) => word !== '')
  const lock = params.has('lock')
  try {
    if (lock) store?.removeItem(KEY)
    const saved: unknown = lock ? [] : JSON.parse(store?.getItem(KEY) ?? '[]')
    const unlocked = new Set([...(Array.isArray(saved) ? saved : []), ...words])
    if (words.length > 0) store?.setItem(KEY, JSON.stringify([...unlocked]))
    return unlocked
  } catch {
    // Storage can be off, e.g. in private browsing. Then only the link counts.
    return new Set(words)
  }
}

/**
 * Reads the unlocked words from this page's link and this device, and takes
 * them out of the address bar, where others might see them.
 */
export function readUnlocks(): Set<string> {
  let store: Store | undefined
  try {
    store = localStorage
  } catch {
    // Not allowed here, e.g. with all site data blocked.
  }
  const unlocked = unlockedWords(location.search, store)
  const params = new URLSearchParams(location.search)
  if (params.has('unlock') || params.has('lock')) {
    params.delete('unlock')
    params.delete('lock')
    const rest = params.size > 0 ? `?${params}` : ''
    history.replaceState(history.state, '', location.pathname + rest + location.hash)
  }
  return unlocked
}

/** The groups to offer: every group without `unlock`, and those whose word is unlocked. */
export function visibleGroups(groups: Group[], unlocked: Set<string>): Group[] {
  return groups.filter((group) => group.unlock === undefined || unlocked.has(group.unlock))
}
