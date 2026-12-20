<script lang="ts">
  import Controls from './Controls.svelte'
  import { findProblems } from './emojis.ts'
  import { deal, initialGame, isPaused, step } from './game.ts'
  import { keepScreenAwake, listen } from './input.ts'
  import Picker from './Picker.svelte'
  import RoundView from './RoundView.svelte'
  import { groups } from './songs.ts'

  const groupSizes = groups.map((group) => group.rounds.length)

  let game = $state.raw(initialGame(groups.length))
  const slot = $derived(game.order[game.position])
  const shown = $derived(game.shown[game.position])

  const problems = import.meta.env.DEV ? findProblems(groups) : []

  $effect(() =>
    listen(
      (input) => (game = step(game, input, (picked) => deal(groupSizes, picked))),
      () => game.screen === 'start' && !isPaused(game),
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
    {#if isPaused(game)}
      <Controls
        large
        controls={[
          { action: 'New game', xbox: 'A', keyboard: 'Enter' },
          { action: 'Resume', xbox: 'B', keyboard: 'Backspace' },
        ]}
      />
    {:else}
      <p class="prompt">Press any button to start</p>
      <Controls
        controls={[
          { action: 'Reveal, then next', xbox: 'A', keyboard: 'Enter' },
          { action: 'Back', xbox: 'B', keyboard: 'Backspace' },
          { action: 'Hints', xbox: '↓ ↑', keyboard: '↓ ↑' },
          { action: 'Skip', xbox: '← →', keyboard: '← →' },
          { action: 'Start screen', xbox: 'Select', keyboard: 'Esc' },
        ]}
      />
    {/if}
  </main>
{:else if game.screen === 'pick'}
  <main class="center pick">
    <h2>Pick your groups</h2>
    <Picker {groups} picked={game.picked} cursor={game.cursor} />
    <dl class="controls">
      <div><dt>↓ ↑</dt><dd>Move</dd></div>
      <div><dt>A</dt><dd>Tick or start</dd></div>
      <div><dt>B</dt><dd>Back</dd></div>
    </dl>
  </main>
{:else if game.screen === 'round'}
  <main>
    <p class="counter">{game.position + 1} / {game.order.length}</p>
    {#key game.position}
      <RoundView
        group={groups[slot.group].name}
        round={groups[slot.group].rounds[slot.round]}
        yearFirst={slot.yearFirst}
        hints={shown.hints}
        answer={shown.answer}
      />
    {/key}
  </main>
{:else}
  <main class="center">
    <h1>That’s all!</h1>
    <p class="prompt">Press A to play again</p>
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

  .pick {
    gap: 3vh;
  }

  h2 {
    margin: 0;
    font-size: min(5.5vw, 9vh);
    line-height: 1.1;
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
