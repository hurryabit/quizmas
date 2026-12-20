import type { Input } from './game.ts'

// Button indices of the W3C "Standard Gamepad" layout.
const BUTTONS: Record<number, Input> = {
  0: 'confirm', // A
  1: 'back', // B
  8: 'home', // View, formerly Select
  12: 'up',
  13: 'down',
  14: 'left',
  15: 'right',
}

const KEYS: Record<string, Input> = {
  Enter: 'confirm',
  Backspace: 'back',
  Escape: 'home',
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
}

const MODIFIERS = ['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Fn']

type Pad = { index: number; buttons: readonly { pressed: boolean }[] }

/**
 * Returns the buttons that went down since the last call. `held` carries the
 * pressed buttons per controller between calls.
 *
 * A controller only becomes visible to the page once a button is pressed. That
 * press starts the game, but mid-game (after a controller reconnects) it must
 * not reveal an answer, hence `countFirstPress`.
 */
export function readPads(
  pads: readonly (Pad | null)[],
  held: Map<number, Set<number>>,
  countFirstPress: boolean,
): Input[] {
  const inputs: Input[] = []
  const connected = new Set<number>()
  for (const pad of pads) {
    if (!pad) continue
    connected.add(pad.index)
    const pressed = new Set(pad.buttons.flatMap((b, i) => (b.pressed ? [i] : [])))
    const before = held.get(pad.index) ?? (countFirstPress ? new Set<number>() : pressed)
    for (const button of pressed) {
      if (!before.has(button)) inputs.push(BUTTONS[button] ?? 'other')
    }
    held.set(pad.index, pressed)
  }
  for (const index of [...held.keys()]) {
    if (!connected.has(index)) held.delete(index)
  }
  return inputs
}

/** Sends controller and keyboard presses to `onInput`. Returns a stop function. */
export function listen(
  onInput: (input: Input) => void,
  countFirstPress: () => boolean,
): () => void {
  const held = new Map<number, Set<number>>()
  let frame = 0

  function poll() {
    frame = requestAnimationFrame(poll)
    const inputs = readPads(navigator.getGamepads(), held, countFirstPress())
    for (const input of inputs) onInput(input)
  }

  function onKeydown(event: KeyboardEvent) {
    // Leave browser shortcuts such as Cmd+R alone.
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (MODIFIERS.includes(event.key)) return
    const input = KEYS[event.key] ?? 'other'
    if (input !== 'other') event.preventDefault()
    if (!event.repeat) onInput(input)
  }

  frame = requestAnimationFrame(poll)
  window.addEventListener('keydown', onKeydown)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('keydown', onKeydown)
  }
}

/** Controller input may not count as activity, so stop the display sleeping. */
export function keepScreenAwake(): () => void {
  async function request() {
    if (document.visibilityState !== 'visible') return
    try {
      await navigator.wakeLock?.request('screen')
    } catch {
      // Refused, e.g. on low battery. The game works without it.
    }
  }
  // The browser releases the lock whenever the page is hidden.
  request()
  document.addEventListener('visibilitychange', request)
  return () => document.removeEventListener('visibilitychange', request)
}
