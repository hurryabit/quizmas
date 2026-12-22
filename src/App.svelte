<script lang="ts">
  import Controls from './Controls.svelte'
  import { LABELS, type Device } from './devices.ts'
  import { findProblems } from './check.ts'
  import { deal, initialGame, isPaused, step, tapRow, type Input } from './game.ts'
  import {
    enterFullscreen,
    hideIdlePointer,
    keepScreenAwake,
    listen,
    onFullscreenExit,
    prefersTouch,
  } from './input.ts'
  import Picker from './Picker.svelte'
  import RoundView from './RoundView.svelte'
  import TitleRound from './TitleRound.svelte'
  import TouchButtons from './TouchButtons.svelte'
  import { groups as allGroups, songFile } from './songs.ts'
  import { readUnlocks, visibleGroups } from './unlock.ts'

  /**
   * Groups marked with `unlock` only appear when the link names them, like
   * `?unlock=robert`. In development they all appear, to check them.
   */
  const groups = import.meta.env.DEV ? allGroups : visibleGroups(allGroups, readUnlocks())

  const rounds = groups.map((group) => group.rounds)

  let game = $state.raw(initialGame(groups.length))
  /** The device used last, which decides the labels on screen. */
  let device = $state<Device>(prefersTouch() ? 'touch' : 'keyboard')
  const labels = $derived(LABELS[device])
  const touch = $derived(device === 'touch')
  const slot = $derived(game.order[game.position])
  const shown = $derived(game.shown[game.position])
  /** One to three stars for difficulties 1–3, 4–6 and 7–9. */
  const stars = $derived(
    slot ? Math.min(3, Math.max(1, Math.ceil(groups[slot.group].rounds[slot.round].difficulty / 3))) : 0,
  )

  const problems = import.meta.env.DEV ? findProblems(songFile) : []

  const dealPicked = (picked: boolean[]) => deal(rounds, picked)
  /** Moves the game on, and goes fullscreen when play starts or resumes. */
  function update(next: typeof game) {
    const playing = next.screen === 'round' && game.screen !== 'round'
    game = next
    if (playing) enterFullscreen()
  }
  const apply = (input: Input) => update(step(game, input, dealPicked))

  $effect(() =>
    listen((press) => {
      device = press.device
      // On a keyboard, Space ticks groups, so Enter goes to the start button from
      // any row, and starts from there. Pressing Enter twice never starts by accident.
      const enter = press.device === 'keyboard' && game.screen === 'pick' && press.input === 'confirm'
      const onStart = game.cursor === groups.length + 1
      if (press.input) apply(enter ? (onStart ? 'start' : 'right') : press.input)
    }),
  )
  $effect(keepScreenAwake)
  $effect(hideIdlePointer)
  // Leaving fullscreen mid-round, with Esc or otherwise, pauses the game.
  $effect(() => onFullscreenExit(() => game.screen === 'round' && apply('home')))
</script>

<div class="lights" aria-hidden="true">
  {#each { length: 24 }}<i></i>{/each}
</div>

{#if game.screen === 'start'}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
  <main class="center" onclick={() => isPaused(game) || apply('other')}>
    <TitleRound />
    {#if problems.length > 0}
      <ul class="problems">
        {#each problems as problem}<li>{problem}</li>{/each}
      </ul>
    {/if}
    {#if isPaused(game) && touch}
      <TouchButtons
        large
        onpress={apply}
        buttons={[
          { label: 'New game', input: 'confirm' },
          { label: 'Resume', input: 'back', primary: true },
        ]}
      />
    {:else if isPaused(game)}
      <Controls
        large
        controls={[
          { key: labels.confirm, action: 'New game' },
          { key: labels.back, action: 'Resume' },
        ]}
      />
    {:else}
      <div class="call">
        <p class="prompt">
          {touch ? 'Tap to start' : `Press any ${device === 'keyboard' ? 'key' : 'button'} to start`}
        </p>
        <!-- Keeps its space, so nothing moves when a controller is detected. -->
        <p class={['controller', { hidden: device !== 'keyboard' && !touch }]}>
          Using a controller? Press any button on it.
        </p>
      </div>
      <Controls
        hidden={touch}
        stacked
        controls={[
          { key: labels.confirm, action: 'Reveal, then next' },
          { key: labels.back, action: 'Back' },
          { key: '↓ ↑', action: 'Hints' },
          { key: '← →', action: 'Skip' },
          { key: labels.home, action: 'Start screen' },
        ]}
      />
    {/if}
    <!-- Out of the flow, so it doesn't push the rest of the screen around. -->
    <a class="repo" onclick={(event) => event.stopPropagation()} href="https://github.com/hurryabit/quizmas" target="_blank" rel="noreferrer">
      github.com/hurryabit/quizmas
    </a>
  </main>
{:else if game.screen === 'pick'}
  <main class="center pick">
    <h2>Pick your groups</h2>
    <Picker
      {groups}
      picked={game.picked}
      cursor={game.cursor}
      returnTo={game.returnTo}
      ontap={(row) => update(tapRow(game, row, dealPicked))}
      onscroll={apply}
      {touch}
    />
    {#if touch}
      <TouchButtons onpress={apply} buttons={[{ label: 'Back', input: 'back' }]} />
    {:else}
      <Controls
      controls={device === 'keyboard'
        ? [
            { key: '↓ ↑', action: 'Move' },
            { key: 'Space', action: 'Tick' },
            { key: labels.confirm, action: 'Start' },
            { key: labels.back, action: 'Back' },
          ]
        : [
            { key: '↓ ↑', action: 'Move' },
            { key: labels.confirm, action: 'Tick or start' },
            { key: '→', action: 'Go to start' },
            { key: labels.back, action: 'Back' },
          ]}
    />
    {/if}
  </main>
{:else if game.screen === 'round'}
  <main class={['round', { touch }]}>
    {#key game.position}
      <RoundView
        group={groups[slot.group].name}
        round={groups[slot.group].rounds[slot.round]}
        hints={shown.hints}
        answer={shown.answer}
      />
    {/key}
    <footer>
      {#if touch}
        <TouchButtons
          onpress={apply}
          buttons={[
            { label: '⌂', input: 'home' },
            { label: '‹', input: 'left', disabled: game.position === 0 },
            // Once revealed, the answer can be hidden again, as with Back on a keyboard.
            shown.answer
              ? { label: 'Hide', input: 'back', labels: ['Hint −'] }
              : { label: 'Hint −', input: 'up', disabled: shown.hints === 0, labels: ['Hide'] },
            { label: 'Hint +', input: 'down', disabled: shown.answer || shown.hints >= slot.hints },
            {
              label: shown.answer ? 'Next' : 'Reveal',
              input: 'confirm',
              primary: true,
              labels: ['Reveal', 'Next'],
            },
            { label: '›', input: 'right' },
          ]}
        />
      {/if}
      <p class="corner">
      <!-- Keeps its space, so the counter never moves. -->
      <span class={['stars', { hidden: !shown.answer }]} aria-label="Difficulty {stars} of 3"
        >{'★'.repeat(stars)}{'○'.repeat(3 - stars)}</span
      >
      <span class="counter">{game.position + 1} / {game.order.length}</span>
      </p>
    </footer>
  </main>
{:else}
  <main class="center">
    <h1>That’s all!</h1>
    {#if touch}
      <TouchButtons
        large
        onpress={apply}
        buttons={[
          { label: 'Back', input: 'back' },
          { label: 'Play again', input: 'confirm', primary: true },
        ]}
      />
    {:else}
      <p class="prompt">Press {labels.confirm} to play again</p>
    {/if}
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

  .controller {
    margin-top: 1.5vh;
    font-size: min(2.3vw, 4vh);
  }

  /* Smaller than on the end screen, to leave the start screen to the title. */
  .call .prompt {
    font-size: min(3.8vw, 6.8vh);
  }

  .hidden {
    visibility: hidden;
  }

  .repo {
    position: fixed;
    inset: auto 0 2.5vh;
    font-size: min(1.8vw, 3.2vh);
    color: inherit;
    opacity: 0.55;
    text-decoration: none;
  }

  .repo:hover {
    opacity: 1;
    text-decoration: underline;
  }

  .problems {
    margin: 0;
    padding: 1em 2em;
    list-style: none;
    border-radius: 0.5em;
    background: #a31621;
    font-size: min(2.4vw, 4.4vh);
  }

  .round {
    padding-bottom: 1.5vh;
  }

  /* Touch mode makes the round a little smaller to fit the buttons. */
  .touch {
    --scale: 0.82;
  }

  /* The buttons in the middle, if any, and the corner on the right. */
  footer {
    margin-top: 1.2vh;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
  }

  footer > :global(.buttons) {
    grid-column: 2;
  }

  .corner {
    grid-column: 3;
    justify-self: end;
    display: flex;
    gap: 0.8em;
    align-items: baseline;
    font-size: min(1.8vw, 3.2vh);
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    opacity: 0.7;
  }

  .stars {
    letter-spacing: 0.1em;
    color: var(--gold);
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
