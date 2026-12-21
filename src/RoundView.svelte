<script lang="ts">
  import { splitEmojis } from './emojis.ts'
  import type { Round } from './types.ts'

  interface Props {
    /** Name of the group that the round belongs to. */
    group: string
    round: Round
    /** How many hints to show, counting the artist's name after the round's hints. */
    hints: number
    answer: boolean
  }

  let { group, round, hints, answer }: Props = $props()

  const showArtist = $derived(answer || hints > round.hints.length)

  let row: HTMLElement
  /** Shrinks the hints so that they fit on one line. */
  let fit = $state(1)
  $effect(() => {
    const measure = () => {
      // Hidden pills keep their space, so this stays the same for the whole round.
      const current = row.style.getPropertyValue('--fit')
      row.style.setProperty('--fit', '1')
      const pills = [...row.children] as HTMLElement[]
      const gaps = parseFloat(getComputedStyle(row).columnGap) * (pills.length - 1)
      const width = pills.reduce((sum, pill) => sum + pill.offsetWidth, 0)
      row.style.setProperty('--fit', current)
      // offsetWidth rounds, so allow a pixel per pill.
      fit = Math.min(1, (row.clientWidth - gaps - pills.length) / width)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(row)
    return () => observer.disconnect()
  })
  const clues = $derived(
    round.songs
      ? round.songs.map((song) => ({
          label: null,
          emojis: song.emojis,
          answer: song.title,
          shown: answer,
        }))
      : [
          {
            label: 'Artist',
            emojis: round.artistEmojis,
            answer: round.artist,
            shown: showArtist,
          },
          {
            label: 'Song',
            emojis: round.song.emojis,
            answer: round.song.title,
            shown: answer,
          },
        ],
  )
</script>

<!-- Hidden parts keep their space, so revealing them never moves the clues. -->
<div class={['clues', { two: round.songs }]}>
  {#if round.songs}
    <!-- One label across both songs, so it's clear they share an artist. -->
    <h2 class="shared">Two songs by the same artist</h2>
  {/if}
  {#each clues as clue, i}
    {#if i > 0}
      <!-- Built like a clue, so that the sign lines up with the emojis. -->
      <div aria-hidden="true">
        {#if !round.songs}<div class="label">&nbsp;</div>{/if}
        <div class="emojis"><span class="sign">{round.songs ? '+' : '–'}</span></div>
        <p class="answer"></p>
      </div>
    {/if}
    <section>
      {#if clue.label}<h2>{clue.label}</h2>{/if}
      <div class="emojis">
        {#each splitEmojis(clue.emojis) as emoji}<span>{emoji}</span>{/each}
      </div>
      <p class={['answer', { long: clue.answer.length > 32, hidden: !clue.shown }]}>
        {clue.answer}
      </p>
    </section>
  {/each}
</div>
{#if round.songs}
  <p class={['artist', { hidden: !showArtist }]}>{round.artist}</p>
{/if}
<p class="hints" bind:this={row} style:--fit={fit}>
  {#each round.hints as text, i}
    <span class={{ hidden: i >= hints && !answer }}>{text}</span>
  {/each}
  <!-- Not a hint: shows where the round came from once it is solved. -->
  <span class={['group', { hidden: !answer }]}>{group}</span>
</p>

<style>
  .clues {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    column-gap: 1vw;
    align-items: center;
    align-content: center;
  }

  .shared {
    grid-column: 1 / -1;
    text-align: center;
  }

  section {
    text-align: center;
    min-width: 0;
  }

  h2,
  .label {
    margin: 0 0 1.5vh;
    font-size: min(3.4vw, calc(6vh * var(--scale, 1)));
    color: var(--gold);
  }

  .emojis {
    height: 1.15em;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5vw;
    font-family: 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif;
    font-size: min(17vw, calc(31vh * var(--scale, 1)));
    line-height: 1.15;
  }

  .sign {
    font-family: system-ui, sans-serif;
    font-size: 0.4em;
    font-weight: 800;
    color: var(--gold);
  }

  /* Leaves room for the artist line. */
  .two .emojis {
    font-size: min(17vw, calc(26vh * var(--scale, 1)));
  }

  p {
    margin: 0;
    transition: opacity 0.25s;
  }

  .hidden {
    visibility: hidden;
    opacity: 0;
    transition: none;
  }

  .answer {
    height: 2.2em;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: min(4.8vw, calc(8.5vh * var(--scale, 1)));
    font-weight: 800;
    line-height: 1.1;
    text-wrap: balance;
  }

  .answer.long {
    height: 3.3em;
    font-size: min(3.2vw, calc(5.67vh * var(--scale, 1)));
  }

  .artist {
    text-align: center;
    font-size: min(6vw, calc(10.5vh * var(--scale, 1)));
    font-weight: 800;
    line-height: 1.15;
    color: var(--gold);
  }

  .hints {
    margin-top: 1.5vh;
    display: flex;
    justify-content: center;
    gap: 1.5vw;
    font-size: calc(min(2.7vw, calc(4.8vh * var(--scale, 1))) * var(--fit));
    font-weight: 700;
    white-space: nowrap;
  }

  .hints span {
    transition:
      opacity 0.25s,
      scale 0.25s;
    padding: 0.15em 0.7em;
    border: 0.08em solid currentColor;
    border-radius: 2em;
  }

  .hints .group {
    color: var(--gold);
  }

  .hints .hidden {
    scale: 0.6;
    transition: none;
  }

  @media (prefers-reduced-motion: reduce) {
    p,
    .hints span {
      transition: none;
    }
  }
</style>
