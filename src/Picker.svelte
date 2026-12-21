<script lang="ts">
  import type { Group } from './types.ts'

  interface Props {
    groups: Group[]
    picked: boolean[]
    /** The focused row: 0 is all groups, then each group, then the start button. */
    cursor: number
    /** The row that was focused before the start button. */
    returnTo: number
    /** A tap on a row, counted like `cursor`. */
    ontap: (row: number) => void
    /** A tap on the arrows that show more rows above or below. */
    onscroll: (input: 'up' | 'down') => void
    /**
     * Whether the list scrolls under a finger, like any list on a touch screen.
     * Otherwise it follows the focused row, which is then highlighted.
     */
    touch: boolean
  }

  let { groups, picked, cursor, returnTo, ontap, onscroll, touch }: Props = $props()

  /** How many rows fit on screen at a comfortable size. Longer lists scroll. */
  const MAX_VISIBLE = 7

  const rows = $derived([
    {
      name: 'All groups',
      mark: picked.includes(false) ? (picked.includes(true) ? '–' : '') : '✓',
      count: groups.reduce((sum, group) => sum + group.rounds.length, 0),
      unlock: undefined,
    },
    ...groups.map((group, i) => ({
      name: group.name,
      mark: picked[i] ? '✓' : '',
      count: group.rounds.length,
      // Development shows hidden groups too, so mark them.
      unlock: import.meta.env.DEV ? group.unlock : undefined,
    })),
  ])
  const visible = $derived(Math.min(rows.length, MAX_VISIBLE))
  const lastTop = $derived(rows.length - visible)
  /** The row to keep in view. The list stays put while the start button is focused. */
  const current = $derived(cursor === rows.length ? returnTo : cursor)
  /** The first visible row. Keeps the current row in the middle where possible. */
  const followed = $derived(Math.max(0, Math.min(lastTop, current - Math.floor(visible / 2))))

  let viewport: HTMLElement
  /** The first visible row when scrolling by touch. */
  let scrolled = $state(0)
  const rowHeight = () => viewport.scrollHeight / rows.length
  const top = $derived(touch ? scrolled : followed)

  /** Shows the rows above or below, a page at a time, like the arrow keys would. */
  function page(input: 'up' | 'down') {
    if (!touch) return onscroll(input)
    const step = input === 'up' ? -visible : visible
    viewport.scrollBy({ top: step * rowHeight(), behavior: 'smooth' })
  }

  const total = $derived(
    groups.reduce((sum, group, i) => sum + (picked[i] ? group.rounds.length : 0), 0),
  )
</script>

<div class={['picker', { touch }]} style:--visible={visible} style:--top={top}>
  <div
    class="window"
    bind:this={viewport}
    onscroll={() => (scrolled = Math.round(viewport.scrollTop / rowHeight()))}
  >
    <div class="list">
      {#each rows as { name, mark, count, unlock }, i}
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        <div class={['row', { focused: !touch && i === cursor }]} onclick={() => ontap(i)}>
          <span class="box">{mark}</span>
          <span class="name"
            >{name}{#if unlock}<span class="unlock">?unlock={unlock}</span>{/if}</span
          >
          <span>{count}</span>
        </div>
      {/each}
    </div>
  </div>
  <!-- Keys and controllers have their own handling, so these are for touch only. -->
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <span class={['more', 'above', { hidden: top === 0 }]} onclick={() => page('up')}>▲</span>
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <span class={['more', 'below', { hidden: top === lastTop }]} onclick={() => page('down')}
    >▼</span
  >
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div
    class={['row', 'start', { focused: !touch && cursor === rows.length, disabled: total === 0 }]}
    onclick={() => ontap(rows.length)}
  >
    {total === 0 ? 'Pick at least one group' : `Start: ${total} rounds`}
  </div>
</div>

<style>
  .picker {
    --row: 1.45em;
    --gap: 0.15em;

    position: relative;
    /* One more row for the start button. */
    font-size: min(4vw, 42vh / (var(--visible) + 1));
    font-weight: 700;
    line-height: 1.2;
  }

  .window {
    height: calc(var(--visible) * (var(--row) + var(--gap)) - var(--gap));
    overflow: hidden;
  }

  /* Scrolls like any list, and always comes to rest on a whole row. */
  .touch .window {
    overflow-y: auto;
    overscroll-behavior: contain;
    scroll-snap-type: y mandatory;
    scrollbar-width: none;
  }

  .touch .row {
    scroll-snap-align: start;
  }

  .touch .list {
    translate: none;
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: var(--gap);
    translate: 0 calc(-1 * var(--top) * (var(--row) + var(--gap)));
    transition: translate 0.15s;
  }

  /* Next to the list, level with its first and last visible rows. */
  .more {
    position: absolute;
    left: calc(100% + 0.4em);
    line-height: var(--row);
    color: var(--gold);
  }

  /* Easier to hit with a finger. */
  .more::before {
    content: '';
    position: absolute;
    inset: -0.3em -0.5em;
  }

  .above {
    top: 0;
  }

  .below {
    top: calc((var(--visible) - 1) * (var(--row) + var(--gap)));
  }

  .hidden {
    visibility: hidden;
  }

  .row {
    box-sizing: border-box;
    flex: none;
    height: var(--row);
    display: flex;
    align-items: center;
    gap: 0.6em;
    padding: 0 0.7em;
    border-radius: 0.35em;
    text-align: left;
    font-variant-numeric: tabular-nums;
  }

  .name {
    flex: 1;
    padding-right: 1em;
  }

  .unlock {
    margin-left: 0.6em;
    font-size: 0.6em;
    opacity: 0.6;
  }

  .box {
    width: 0.9em;
    height: 0.9em;
    border: 0.09em solid currentColor;
    border-radius: 0.2em;
    font-size: 0.85em;
    line-height: 0.9em;
    text-align: center;
  }

  .start {
    justify-content: center;
    height: 1.6em;
    margin-top: 0.35em;
    border: 0.08em solid var(--gold);
    color: var(--gold);
    font-weight: 800;
  }

  .focused {
    background: var(--gold);
    color: var(--background);
  }

  .disabled {
    border-color: currentColor;
    background: none;
    color: var(--text);
    opacity: 0.6;
  }

  .disabled.focused {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .list {
      transition: none;
    }
  }
</style>
