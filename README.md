# Quizmas

An emoji song guessing game for a big screen and one game master.

```sh
npm install
npm run dev      # play locally
npm test         # check the song list and game logic
npm run build    # static site in dist/
```

Edit the songs in [src/songs.ts](src/songs.ts).

| Action | Xbox | Keyboard |
| --- | --- | --- |
| Reveal, then next round | A | Enter |
| Undo a step | B | Backspace / Esc |
| Show the next hint | D-pad ↑ | ↑ |
| Menu (resume, shuffle and restart) | D-pad ↓ | ↓ |
| Previous / next round | D-pad ← / → | ← / → |
