# Quizmas

An emoji song guessing game for a big screen and one game master.

```sh
npm install
npm run dev      # play locally
npm test         # check the song list and game logic
npm run build    # static site in dist/
```

Edit the songs in [src/songs.ts](src/songs.ts).

Hints appear in this order: genre, then country and year (shuffled), then the
artist's name.

| Action | Xbox | Keyboard |
| --- | --- | --- |
| Reveal, then next round | A | Enter |
| Undo a step | B | Backspace |
| Add / remove a hint | D-pad ↓ / ↑ | ↓ / ↑ |
| Previous / next round | D-pad ← / → | ← / → |
| Start screen (new game or resume) | View (Select) | Esc |
