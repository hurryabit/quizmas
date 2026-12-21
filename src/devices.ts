export type Device = 'keyboard' | 'touch' | 'xbox' | 'playstation' | 'ps3' | 'nintendo'

/** What is printed on the keys and buttons. The arrows are the same everywhere. */
export const LABELS: Record<Device, { confirm: string; back: string; home: string }> = {
  keyboard: { confirm: 'Enter', back: 'Backspace', home: 'Esc' },
  // Touch mode shows buttons instead of these, but keeps them for completeness.
  touch: { confirm: 'Next', back: 'Back', home: '⌂' },
  xbox: { confirm: 'A', back: 'B', home: 'Select' },
  playstation: { confirm: '✕', back: '○', home: 'Share' },
  ps3: { confirm: '✕', back: '○', home: 'Select' },
  // Buttons are numbered by position, and Nintendo has A and B the other way round.
  nintendo: { confirm: 'B', back: 'A', home: '−' },
}

/**
 * Recognises a controller by its `Gamepad.id`. The format is up to the browser:
 * - Chrome: `Xbox Controller (STANDARD GAMEPAD Vendor: 045e Product: 02fd)`
 * - others: `45e-2fd-Xbox Controller`, or just a name
 *
 * Unknown controllers are treated as Xbox, the most common layout.
 */
export function identifyController(id: string): Device {
  const match =
    /vendor:\s*([0-9a-f]+)\s+product:\s*([0-9a-f]+)/i.exec(id) ??
    /^([0-9a-f]{1,4})-([0-9a-f]{1,4})-/i.exec(id)
  const vendor = match ? parseInt(match[1], 16) : null
  const product = match ? parseInt(match[2], 16) : null

  if (vendor === 0x054c || /playstation|dualshock|dualsense/i.test(id)) {
    return product === 0x0268 || /playstation\(r\)3/i.test(id) ? 'ps3' : 'playstation'
  }
  if (vendor === 0x057e || /nintendo|joy-con/i.test(id)) return 'nintendo'
  return 'xbox'
}
