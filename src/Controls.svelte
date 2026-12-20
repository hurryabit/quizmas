<script lang="ts">
  interface Control {
    action: string
    xbox: string
    keyboard: string
  }

  let { controls, large = false }: { controls: Control[]; large?: boolean } = $props()
</script>

<table class={{ large }}>
  <thead>
    <tr>
      <td></td>
      {#each controls as { action }}<th scope="col">{action}</th>{/each}
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Xbox</th>
      {#each controls as { xbox }}<td><kbd>{xbox}</kbd></td>{/each}
    </tr>
    <tr>
      <th scope="row">Keyboard</th>
      {#each controls as { keyboard }}<td><kbd>{keyboard}</kbd></td>{/each}
    </tr>
  </tbody>
</table>

<style>
  table {
    border-spacing: 1.6em 0.5em;
    font-size: min(2.4vw, 4.4vh);
    line-height: 1.2;
    white-space: nowrap;
  }

  .large {
    font-size: min(3.6vw, 6.5vh);
  }

  th,
  td {
    padding: 0;
  }

  th {
    font-weight: 600;
  }

  th[scope='row'] {
    text-align: left;
    color: var(--gold);
  }

  kbd {
    display: inline-block;
    padding: 0.1em 0.6em;
    border-radius: 0.4em;
    background: var(--text);
    color: var(--background);
    font-family: inherit;
    font-weight: 800;
  }
</style>
