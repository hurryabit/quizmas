interface Size {
  width: number
  height: number
}

/**
 * Attaches to an element and shrinks its text until its content fits into the
 * element, by setting `--fit` (1 when it fits as is), which its font size has to
 * multiply. Hidden content still takes up space, so this does not change while
 * revealing. `measure` says how much room the content wants.
 */
export function fitText(measure: (node: HTMLElement) => Size) {
  return (node: HTMLElement) => {
    const fit = () => {
      let scale = 1
      node.style.setProperty('--fit', '1')
      // Wrapping changes as the text shrinks, so measure again after shrinking.
      for (let i = 0; i < 4; i++) {
        const { width, height } = measure(node)
        const ratio = Math.min(node.clientWidth / width, node.clientHeight / height)
        if (ratio >= 1) break
        scale *= ratio * 0.99
        node.style.setProperty('--fit', String(scale))
      }
    }
    const observer = new ResizeObserver(fit)
    observer.observe(node)
    return () => observer.disconnect()
  }
}

/** How much room an element's text takes: its widest line, and all its lines. */
export function textSize(node: HTMLElement): Size {
  // Only the text itself, as the boxes of an element around it sit a bit higher.
  const text = (node.firstElementChild ?? node) as HTMLElement
  const range = document.createRange()
  range.selectNodeContents(text)
  // Glyphs reach past their line, so count lines instead of measuring them.
  const lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size
  const lineHeight = parseFloat(getComputedStyle(text).lineHeight)
  return { width: range.getBoundingClientRect().width, height: lines * lineHeight }
}

/** How wide a row of flex items is when none of them shrinks. Its height never matters. */
export function rowSize(node: HTMLElement): Size {
  const items = [...node.children] as HTMLElement[]
  const gaps = parseFloat(getComputedStyle(node).columnGap) * (items.length - 1)
  // offsetWidth rounds, so allow a pixel per item.
  const width = items.reduce((sum, item) => sum + item.offsetWidth + 1, gaps)
  return { width, height: node.clientHeight }
}
