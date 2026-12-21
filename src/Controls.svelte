<script lang="ts">
  interface Props {
    controls: { key: string; action: string }[]
    /** Puts the actions below the keys, so that more fit next to each other. */
    stacked?: boolean
    large?: boolean
    /** Hidden, but keeps its space. */
    hidden?: boolean
  }

  let { controls, stacked = false, large = false, hidden = false }: Props = $props()
</script>

<dl class={['controls', { stacked, large, hidden }]}>
  {#each controls as { key, action }}
    <div><dt>{key}</dt><dd>{action}</dd></div>
  {/each}
</dl>

<style>
  dl {
    margin: 0;
    display: flex;
    justify-content: center;
    gap: 1.25em;
    font-size: min(2.4vw, 4.4vh);
    line-height: 1.2;
    white-space: nowrap;
  }

  .large {
    font-size: min(4vw, 7vh);
    font-weight: 700;
  }

  div {
    display: flex;
    align-items: center;
    gap: 0.5em;
  }

  .hidden {
    visibility: hidden;
  }

  .stacked {
    gap: 2em;
  }

  .stacked div {
    flex-direction: column;
  }

  dt {
    padding: 0.1em 0.6em;
    border-radius: 0.4em;
    background: var(--text);
    color: var(--background);
    font-weight: 800;
  }

  dd {
    margin: 0;
  }
</style>
