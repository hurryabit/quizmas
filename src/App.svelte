<script lang="ts">
  import { findProblems } from './emojis.ts'
  import { deal, initialGame, MENU_ITEMS, step } from './game.ts'
  import { keepScreenAwake, listen } from './input.ts'
  import RoundView from './RoundView.svelte'
  import { rounds } from './songs.ts'

  let game = $state.raw(initialGame)
  const slot = $derived(game.order[game.position])
  const shown = $derived(game.shown[game.position])

  const problems = import.meta.env.DEV ? findProblems(rounds) : []

  $effect(() =>
    listen(
      (input) => (game = step(game, input, () => deal(rounds.length))),
      () => game.screen === 'start',
    ),
  )
  $effect(keepScreenAwake)
</script>

<div class="lights" aria-hidden="true">
  {#each { length: 24 }}<i></i>{/each}
</div>

{#if game.screen === 'start'}
  <main class="center">
    <h1>Quizmas</h1>
    {#if problems.length > 0}
      <ul class="problems">
        {#each problems as problem}<li>{problem}</li>{/each}
      </ul>
    {/if}
    <p class="prompt">Press any button to start</p>
    <dl class="controls">
      <div><dt>A</dt><dd>Reveal, then next</dd></div>
      <div><dt>B</dt><dd>Back</dd></div>
      <div><dt>↑</dt><dd>Next hint</dd></div>
      <div><dt>↓</dt><dd>Menu</dd></div>
      <div><dt>← →</dt><dd>Skip</dd></div>
    </dl>
  </main>
{:else if game.screen === 'round'}
  <main>
    <p class="counter">{game.position + 1} / {game.order.length}</p>
    {#key game.position}
      <RoundView
        round={rounds[slot.song]}
        yearFirst={slot.yearFirst}
        hints={shown.hints}
        answer={shown.answer}
      />
    {/key}
  </main>
  {#if game.menu !== null}
    <div class="menu">
      {#each MENU_ITEMS as item, i}
        <div class={{ selected: i === game.menu }}>{item}</div>
      {/each}
    </div>
  {/if}
{:else}
  <main class="center">
    <h1>That’s all!</h1>
    <p class="prompt">Press A to shuffle and play again</p>
  </main>
{/if}

<style>
  main {
    height: 100%;
    box-sizing: border-box;
    padding: 7vh 3vw 4vh;
    display: flex;
    flex-direction: column;
  }

  .center {
    align-items: center;
    justify-content: center;
    gap: 6vh;
    text-align: center;
  }

  h1 {
    margin: 0;
    font-size: min(16vw, 30vh);
    line-height: 1;
    letter-spacing: -0.03em;
    color: var(--gold);
  }

  p {
    margin: 0;
  }

  .prompt {
    font-size: min(5vw, 9vh);
    font-weight: 700;
  }

  .controls {
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2vh 3vw;
    font-size: min(2.4vw, 4.4vh);
  }

  .controls div {
    display: flex;
    align-items: center;
    gap: 0.5em;
  }

  .controls dt {
    padding: 0.1em 0.6em;
    border-radius: 0.4em;
    background: var(--text);
    color: var(--background);
    font-weight: 800;
  }

  .controls dd {
    margin: 0;
  }

  .problems {
    margin: 0;
    padding: 1em 2em;
    list-style: none;
    border-radius: 0.5em;
    background: #a31621;
    font-size: min(2.4vw, 4.4vh);
  }

  .counter {
    text-align: center;
    font-size: min(3vw, 5.4vh);
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .menu {
    position: fixed;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4vh;
    background: rgb(4 24 18 / 94%);
    font-size: min(6vw, 11vh);
    font-weight: 800;
  }

  .menu div {
    padding: 0.2em 0.8em;
    border-radius: 0.3em;
  }

  .menu .selected {
    background: var(--gold);
    color: var(--background);
  }

  .lights {
    position: fixed;
    inset: 1.5vh 2vw auto;
    display: flex;
    justify-content: space-between;
  }

  .lights i {
    width: 1.8vh;
    height: 1.8vh;
    border-radius: 50%;
    background: #ff5a4f;
  }

  .lights i:nth-child(3n + 1) {
    background: var(--gold);
  }

  .lights i:nth-child(3n + 2) {
    background: #5fd3ff;
  }
</style>
