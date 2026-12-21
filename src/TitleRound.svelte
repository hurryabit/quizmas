<script lang="ts">
  import { splitEmojis } from './emojis.ts'

  const songs = [
    { emojis: '🎵❓', answer: 'Music Quiz' },
    { emojis: '🎄🎅', answer: 'Christmas' },
  ]
</script>

<!-- The title as a solved two-song round: Music Quiz + Christmas = Quizmas. -->
<div class="title">
  <div class="clues">
    {#each songs as song, i}
      {#if i > 0}<span class="sign" aria-hidden="true">+</span>{/if}
      <section>
        <div class="emojis" aria-hidden="true">
          {#each splitEmojis(song.emojis) as emoji}<span>{emoji}</span>{/each}
        </div>
        <p class="answer">{song.answer}</p>
      </section>
    {/each}
  </div>
  <h1>Quizmas</h1>
</div>

<style>
  .title {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1vh;
  }

  .clues {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    column-gap: 3vw;
    align-items: start;
  }

  section {
    text-align: center;
  }

  .emojis {
    display: flex;
    justify-content: center;
    gap: 1vw;
    font-family: 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif;
    font-size: min(7vw, 12vh);
    line-height: 1.15;
  }

  /* Level with the emojis, as in a round. */
  .sign {
    font-size: min(2.8vw, 4.8vh);
    line-height: calc(min(7vw, 12vh) * 1.15);
    font-weight: 800;
    color: var(--gold);
  }

  .answer {
    margin: 0;
    font-size: min(2.6vw, 4.6vh);
    font-weight: 800;
  }

  h1 {
    margin: 0;
    font-size: min(10.5vw, 18vh);
    line-height: 1;
    letter-spacing: -0.03em;
    color: var(--gold);
  }
</style>
