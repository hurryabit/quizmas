import { identifyController, type Device } from './devices.ts'
import type { Input } from './game.ts'

// Button indices of the W3C "Standard Gamepad" layout.
const BUTTONS: Record<number, Input> = {
  0: 'confirm', // bottom, A on Xbox
  1: 'back', // right, B on Xbox
  8: 'home', // centre left, View (formerly Select) on Xbox
  12: 'up',
  13: 'down',
  14: 'left',
  15: 'right',
}

const KEYS: Record<string, Input> = {
  // While picking groups, the game takes Enter as `start` instead.
  Enter: 'confirm',
  ' ': 'tick',
  Backspace: 'back',
  Escape: 'home',
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
}

const MODIFIERS = ['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Fn']

interface Pad {
  id: string
  index: number
  buttons: readonly { pressed: boolean }[]
}

interface Press {
  device: Device
  /** Null when a controller has just shown up, which only tells us the device. */
  input: Input | null
}

/**
 * Returns the buttons that went down since the last call. `held` carries the
 * pressed buttons per controller between calls.
 *
 * A controller only becomes visible to the page once a button is pressed. That
 * press has no effect in the game. It lets the start screen show the right
 * labels first, and a controller that reconnects mid-game can't reveal an answer.
 */
export function readPads(
  pads: readonly (Pad | null)[],
  held: Map<number, Set<number>>,
): Press[] {
  const presses: Press[] = []
  const connected = new Set<number>()
  for (const pad of pads) {
    if (!pad) continue
    connected.add(pad.index)
    const device = identifyController(pad.id)
    const pressed = new Set(pad.buttons.flatMap((b, i) => (b.pressed ? [i] : [])))
    const before = held.get(pad.index)
    held.set(pad.index, pressed)
    if (!before) {
      // Several can show up at once. The one in use has a button down and goes last.
      if (pressed.size > 0) presses.push({ device, input: null })
      else presses.unshift({ device, input: null })
      continue
    }
    for (const button of pressed) {
      if (!before.has(button)) presses.push({ device, input: BUTTONS[button] ?? 'other' })
    }
  }
  for (const index of [...held.keys()]) {
    if (!connected.has(index)) held.delete(index)
  }
  return presses
}

/** Whether the device is mainly used by touch, like an iPad without a keyboard. */
export function prefersTouch(): boolean {
  return matchMedia('(pointer: coarse)').matches
}

/**
 * Sends controller and keyboard presses to `onPress`. A touch on the screen only
 * switches to touch mode: the on-screen buttons handle the taps themselves.
 * Returns a stop function.
 */
export function listen(onPress: (press: Press) => void): () => void {
  const held = new Map<number, Set<number>>()
  let frame = 0

  function poll() {
    frame = requestAnimationFrame(poll)
    for (const press of readPads(navigator.getGamepads(), held)) onPress(press)
  }

  function onKeydown(event: KeyboardEvent) {
    // Leave browser shortcuts such as Cmd+R alone.
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (MODIFIERS.includes(event.key)) return
    const input = KEYS[event.key] ?? 'other'
    if (input !== 'other') event.preventDefault()
    if (!event.repeat) onPress({ device: 'keyboard', input })
  }

  function onPointerdown(event: PointerEvent) {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      onPress({ device: 'touch', input: null })
    }
  }

  frame = requestAnimationFrame(poll)
  window.addEventListener('keydown', onKeydown)
  // Capture, so that the mode switches before the tapped button reacts.
  window.addEventListener('pointerdown', onPointerdown, true)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('pointerdown', onPointerdown, true)
  }
}

/**
 * Asks for fullscreen. Browsers only allow it right after a key press (not Esc)
 * or a tap, so it does nothing after a controller press, or when the browser
 * says no. Safari before the standard API has a prefixed version.
 */
export function enterFullscreen() {
  const root = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void }
  if (document.fullscreenElement || navigator.userActivation?.isActive === false) return
  if (root.requestFullscreen) root.requestFullscreen().catch(() => {})
  else root.webkitRequestFullscreen?.()
}

/** Calls `onExit` when the page leaves fullscreen, e.g. after Esc. Returns a stop function. */
export function onFullscreenExit(onExit: () => void): () => void {
  function changed() {
    if (!document.fullscreenElement) onExit()
  }
  document.addEventListener('fullscreenchange', changed)
  return () => document.removeEventListener('fullscreenchange', changed)
}

/** How long the mouse pointer stays visible after it last moved. */
const POINTER_TIMEOUT = 3000

/**
 * Hides the mouse pointer until the mouse moves, and again once it has been
 * still for a while, so that it stays out of the way on a big screen.
 * Returns a stop function.
 */
export function hideIdlePointer(): () => void {
  const root = document.documentElement
  let timer: ReturnType<typeof setTimeout> | undefined
  const hide = () => root.classList.add('hide-pointer')
  function moved(event: PointerEvent) {
    // Browsers also report moves when the page changes under a still pointer.
    if (event.pointerType !== 'mouse' || (event.movementX === 0 && event.movementY === 0)) return
    root.classList.remove('hide-pointer')
    clearTimeout(timer)
    timer = setTimeout(hide, POINTER_TIMEOUT)
  }
  hide()
  addEventListener('pointermove', moved)
  return () => {
    removeEventListener('pointermove', moved)
    clearTimeout(timer)
    root.classList.remove('hide-pointer')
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
