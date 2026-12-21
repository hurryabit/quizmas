<script lang="ts">
  import type { Input } from './game.ts'

  interface Button {
    label: string
    input: Input
    /** Gold, for the main action. */
    primary?: boolean
    disabled?: boolean
    /** Every label the button can show. It is as wide as the widest, so nothing moves. */
    labels?: string[]
  }

  interface Props {
    buttons: Button[]
    onpress: (input: Input) => void
    large?: boolean
  }

  let { buttons, onpress, large = false }: Props = $props()
</script>

<!-- Only shown in touch mode. Keys and controllers have their own handling. -->
<div class={['buttons', { large }]}>
  {#each buttons as { label, input, primary, disabled, labels = [] }}
    <button
      type="button"
      tabindex="-1"
      class={{ primary }}
      {disabled}
      onclick={(event) => {
        event.stopPropagation()
        onpress(input)
      }}
    >
      <span class="label">
        <span>{label}</span>
        {#each labels as other}<span class="reserve" aria-hidden="true">{other}</span>{/each}
      </span>
    </button>
  {/each}
</div>

<style>
  .buttons {
    display: flex;
    justify-content: center;
    gap: 0.5em;
    font-size: min(2.4vw, 4.4vh);
  }

  .large {
    gap: 1em;
    font-size: min(4vw, 7vh);
  }

  button {
    min-width: 2.6em;
    min-height: 44px;
    padding: 0.35em 0.8em;
    border: 0.08em solid currentColor;
    border-radius: 0.5em;
    background: none;
    color: var(--text);
    font: inherit;
    font-weight: 700;
    white-space: nowrap;
    cursor: pointer;
  }

  /* All labels in one cell: the widest sets the width, only the current one shows. */
  .label {
    display: inline-grid;
  }

  .label > span {
    grid-area: 1 / 1;
  }

  .reserve {
    visibility: hidden;
  }

  button:active {
    background: color-mix(in srgb, currentColor 20%, transparent);
  }

  .primary {
    border-color: var(--gold);
    background: var(--gold);
    color: var(--background);
  }

  .primary:active {
    background: color-mix(in srgb, var(--gold) 75%, white);
  }

  button:disabled {
    opacity: 0.35;
  }
</style>
