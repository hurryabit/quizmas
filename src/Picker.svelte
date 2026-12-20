<script lang="ts">
  import type { Group } from './types.ts'

  interface Props {
    groups: Group[]
    picked: boolean[]
    /** The focused row. The start button comes after the last group. */
    cursor: number
  }

  let { groups, picked, cursor }: Props = $props()

  const total = $derived(
    groups.reduce((sum, group, i) => sum + (picked[i] ? group.rounds.length : 0), 0),
  )
</script>

<div class="picker" style:--rows={groups.length + 1}>
  {#each groups as group, i}
    <div class={['row', { focused: i === cursor }]}>
      <span class="box">{picked[i] ? '✓' : ''}</span>
      <span class="name">{group.name}</span>
      <span>{group.rounds.length}</span>
    </div>
  {/each}
  <div class={['row', 'start', { focused: cursor === groups.length, disabled: total === 0 }]}>
    {total === 0 ? 'Pick at least one group' : `Start: ${total} rounds`}
  </div>
</div>

<style>
  .picker {
    display: flex;
    flex-direction: column;
    gap: 0.15em;
    /* Shrinks with the number of groups, so that they always fit. */
    font-size: min(4vw, 42vh / var(--rows));
    font-weight: 700;
    line-height: 1.2;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 0.6em;
    padding: 0.12em 0.7em;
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
    margin-top: 0.2em;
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
</style>
