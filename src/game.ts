export type Action = 'confirm' | 'back' | 'up' | 'down' | 'left' | 'right'

/** `other` is any remaining button or key. It only matters on the start screen. */
export type Input = Action | 'other'

export const MENU_ITEMS = ['Resume', 'Shuffle and restart'] as const

export const HINT_COUNT = 3

/** One round as dealt for this game. */
export interface Slot {
  /** Index into the song list. */
  song: number
  /** Whether the year hint comes before the country hint. */
  yearFirst: boolean
}

export interface Game {
  screen: 'start' | 'round' | 'end'
  /** The rounds in playing order. */
  order: Slot[]
  position: number
  /** What has been shown so far, per position, so going back undoes a step. */
  shown: { hints: number; answer: boolean }[]
  /** Selected menu item, or null while the menu is closed. */
  menu: number | null
}

export const initialGame: Game = {
  screen: 'start',
  order: [],
  position: 0,
  shown: [],
  menu: null,
}

export function deal(count: number): Slot[] {
  const order = Array.from({ length: count }, (_, i) => ({
    song: i,
    yearFirst: Math.random() < 0.5,
  }))
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

function newGame(order: Slot[]): Game {
  return {
    screen: 'round',
    order,
    position: 0,
    shown: order.map(() => ({ hints: 0, answer: false })),
    menu: null,
  }
}

function show(game: Game, change: Partial<Game['shown'][number]>): Game {
  return {
    ...game,
    shown: game.shown.map((s, i) => (i === game.position ? { ...s, ...change } : s)),
  }
}

function next(game: Game): Game {
  return game.position + 1 < game.order.length
    ? { ...game, position: game.position + 1 }
    : { ...game, screen: 'end' }
}

function previous(game: Game): Game {
  return { ...game, position: Math.max(0, game.position - 1) }
}

export function step(game: Game, input: Input, shuffle: () => Slot[]): Game {
  if (game.screen === 'start') return newGame(shuffle())

  if (game.screen === 'end') {
    if (input === 'confirm') return newGame(shuffle())
    if (input === 'back' || input === 'left') return { ...game, screen: 'round' }
    return game
  }

  if (game.menu !== null) {
    switch (input) {
      case 'up':
        return { ...game, menu: Math.max(0, game.menu - 1) }
      case 'down':
        return { ...game, menu: Math.min(MENU_ITEMS.length - 1, game.menu + 1) }
      case 'confirm':
        return game.menu === 0 ? { ...game, menu: null } : newGame(shuffle())
      case 'back':
        return { ...game, menu: null }
      default:
        return game
    }
  }

  const { hints, answer } = game.shown[game.position]
  switch (input) {
    case 'confirm':
      return answer ? next(game) : show(game, { answer: true })
    case 'back':
      return answer ? show(game, { answer: false }) : previous(game)
    case 'up':
      return show(game, { hints: Math.min(HINT_COUNT, hints + 1) })
    case 'down':
      return { ...game, menu: 0 }
    case 'left':
      return previous(game)
    case 'right':
      return next(game)
    default:
      return game
  }
}
