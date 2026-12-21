export type Action = 'confirm' | 'back' | 'up' | 'down' | 'left' | 'right' | 'home'

/** `other` is any remaining button or key. It only matters on the start screen. */
export type Input = Action | 'other'

/** Genre, country and year in either order, then the artist's name. */
export const HINT_COUNT = 4

/** One round as dealt for this game. */
export interface Slot {
  /** Index into the groups. */
  group: number
  /** Index into the rounds of that group. */
  round: number
  /** Whether the year hint comes before the country hint. */
  yearFirst: boolean
}

export interface Game {
  screen: 'start' | 'pick' | 'round' | 'end'
  /** Which groups are ticked. */
  picked: boolean[]
  /** Focused row while picking: 0 is all groups, then each group, then the start button. */
  cursor: number
  /** The row that was focused before the start button. */
  returnTo: number
  /** The rounds in playing order. Empty until the first game starts. */
  order: Slot[]
  position: number
  /** What has been shown so far, per position, so going back undoes a step. */
  shown: { hints: number; answer: boolean }[]
}

export function initialGame(groupCount: number): Game {
  return {
    screen: 'start',
    picked: Array.from({ length: groupCount }, () => true),
    cursor: 0,
    returnTo: 0,
    order: [],
    position: 0,
    shown: [],
  }
}

/** Whether the start screen was opened mid-game, so that the game can resume. */
export function isPaused(game: Game): boolean {
  return game.screen === 'start' && game.order.length > 0
}

/**
 * How far a round can move away from strict difficulty order: a round can swap
 * places with rounds up to this much harder or easier.
 */
export const DIFFICULTY_SPREAD = 3

/**
 * Deals the rounds of all picked groups into one deck, roughly from easy to hard.
 * `difficulties` holds the difficulty of every round, per group.
 */
export function deal(difficulties: number[][], picked: boolean[]): Slot[] {
  return difficulties
    .flatMap((rounds, group) =>
      picked[group]
        ? rounds.map((difficulty, round) => ({
            slot: { group, round, yearFirst: Math.random() < 0.5 },
            key: difficulty + Math.random() * DIFFICULTY_SPREAD,
          }))
        : [],
    )
    .sort((a, b) => a.key - b.key)
    .map(({ slot }) => slot)
}

function newGame(game: Game, order: Slot[]): Game {
  return {
    ...game,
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

function pick(game: Game, input: Input, deal: (picked: boolean[]) => Slot[]): Game {
  const { picked, cursor, returnTo } = game
  const start = picked.length + 1
  const rows = start + 1
  const focus = (row: number) => ({
    ...game,
    cursor: row,
    returnTo: row === start ? cursor : returnTo,
  })
  switch (input) {
    case 'up':
      return focus((cursor + rows - 1) % rows)
    case 'down':
      return focus((cursor + 1) % rows)
    case 'right':
      return cursor === start ? game : focus(start)
    case 'left':
      return cursor === start ? focus(returnTo) : game
    case 'confirm':
      if (cursor === 0) {
        const all = !picked.includes(false)
        return { ...game, picked: picked.map(() => !all) }
      }
      if (cursor <= picked.length) {
        return { ...game, picked: picked.map((p, i) => (i === cursor - 1 ? !p : p)) }
      }
      return picked.includes(true) ? newGame(game, deal(picked)) : game
    case 'back':
    case 'home':
      return { ...game, screen: 'start' }
    default:
      return game
  }
}

/** A tap on a row of the picker: ticks or unticks it, or starts the game. */
export function tapRow(game: Game, row: number, deal: (picked: boolean[]) => Slot[]): Game {
  const start = game.picked.length + 1
  const returnTo = row === start ? game.returnTo : row
  return pick({ ...game, cursor: row, returnTo }, 'confirm', deal)
}

export function step(game: Game, input: Input, deal: (picked: boolean[]) => Slot[]): Game {
  if (game.screen === 'start') {
    if (!isPaused(game) || input === 'confirm') return { ...game, screen: 'pick', cursor: 0 }
    if (input === 'back' || input === 'home') return { ...game, screen: 'round' }
    return game
  }

  if (game.screen === 'pick') return pick(game, input, deal)

  if (game.screen === 'end') {
    // The game is over, so there is nothing left to resume from here on.
    const finished = { ...initialGame(game.picked.length), picked: game.picked }
    if (input === 'confirm') return { ...finished, screen: 'pick' }
    if (input === 'back' || input === 'left') return { ...game, screen: 'round' }
    if (input === 'home') return finished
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
