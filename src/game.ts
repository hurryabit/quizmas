export type Action = 'confirm' | 'back' | 'up' | 'down' | 'left' | 'right' | 'home'

/** `other` is any remaining button or key. It only matters on the start screen. */
export type Input = Action | 'other'

/** Genre, then country and year in either order, then the artist's name. */
export const HINT_COUNT = 4

/** One round as dealt for this game. */
export interface Slot {
  /** Index into the song list. */
  song: number
  /** Whether the year hint comes before the country hint. */
  yearFirst: boolean
}

export interface Game {
  screen: 'start' | 'round' | 'end'
  /** The rounds in playing order. Empty until the first game starts. */
  order: Slot[]
  position: number
  /** What has been shown so far, per position, so going back undoes a step. */
  shown: { hints: number; answer: boolean }[]
}

export const initialGame: Game = {
  screen: 'start',
  order: [],
  position: 0,
  shown: [],
}

/** Whether the start screen was opened mid-game, so that the game can resume. */
export function isPaused(game: Game): boolean {
  return game.screen === 'start' && game.order.length > 0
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
  if (game.screen === 'start') {
    if (!isPaused(game) || input === 'confirm') return newGame(shuffle())
    if (input === 'back' || input === 'home') return { ...game, screen: 'round' }
    return game
  }

  if (game.screen === 'end') {
    if (input === 'confirm') return newGame(shuffle())
    if (input === 'back' || input === 'left') return { ...game, screen: 'round' }
    if (input === 'home') return initialGame
    return game
  }

  const { hints, answer } = game.shown[game.position]
  switch (input) {
    case 'confirm':
      return answer ? next(game) : show(game, { answer: true })
    case 'back':
      return answer ? show(game, { answer: false }) : previous(game)
    // The answer includes everything the hints show, so leave them alone then.
    case 'down':
      return answer ? game : show(game, { hints: Math.min(HINT_COUNT, hints + 1) })
    case 'up':
      return answer ? game : show(game, { hints: Math.max(0, hints - 1) })
    case 'left':
      return previous(game)
    case 'right':
      return next(game)
    case 'home':
      return { ...game, screen: 'start' }
    default:
      return game
  }
}
