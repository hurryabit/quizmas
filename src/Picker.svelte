<script lang="ts">
  import type { Group } from './types.ts'

  interface Props {
    groups: Group[]
    picked: boolean[]
    /** The focused row. The start button comes after the last group. */
    cursor: number
  }

  let { groups, picked, cursor }: Props = $props()

  /** How many rows fit on screen at a comfortable size. Longer lists scroll. */
  const MAX_VISIBLE = 7

  const visible = $derived(Math.min(groups.length, MAX_VISIBLE))
  const lastTop = $derived(groups.length - visible)
  /** The first visible row. Keeps the focused row in the middle where possible. */
  const top = $derived(Math.max(0, Math.min(lastTop, cursor - Math.floor(visible / 2))))

  const total = $derived(
    groups.reduce((sum, group, i) => sum + (picked[i] ? group.rounds.length : 0), 0),
  )
</script>

<div class="picker" style:--visible={visible} style:--top={top}>
  <div class="window">
    <div class="list">
      {#each groups as group, i}
        <div class={['row', { focused: i === cursor }]}>
          <span class="box">{picked[i] ? '✓' : ''}</span>
          <span class="name">{group.name}</span>
          <span>{group.rounds.length}</span>
        </div>
      {/each}
    </div>
  </div>
  <span class={['more', 'above', { hidden: top === 0 }]}>▲</span>
  <span class={['more', 'below', { hidden: top === lastTop }]}>▼</span>
  <div class={['row', 'start', { focused: cursor === groups.length, disabled: total === 0 }]}>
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
