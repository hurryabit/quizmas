const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })

/** Splits into user-visible characters, so that e.g. 👨‍👩‍👧 counts as one. */
export function splitEmojis(text: string): string[] {
  return [...segmenter.segment(text)]
    .map((s) => s.segment)
    .filter((s) => s.trim() !== '')
}
