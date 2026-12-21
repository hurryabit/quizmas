# Quizmas

An emoji song guessing game for a big screen and one game master.

```sh
npm install
npm run dev      # play locally
npm test         # check the song list and game logic
npm run build    # static site in dist/
```

Edit the songs in [src/songs.ts](src/songs.ts).

The songs are divided into groups. At the start of a game you pick which groups
to play, and their rounds are dealt into one deck, roughly from easy to hard by
each round's `difficulty` (1 to 9).

Each round lists up to 5 `hints`, such as the language, genre, year and
country. They appear one by one in that order, followed by the artist's name. The group a round came from is shown in gold once it is solved.

The screen shows the controls of the device you used last: keyboard, Xbox,
PlayStation or Nintendo. The first press of a controller only makes the browser
detect it.

| Action | Xbox | Keyboard |
| --- | --- | --- |
| Reveal, then next round | A | Enter |
| Undo a step | B | Backspace |
| Add / remove a hint | D-pad ↓ / ↑ | ↓ / ↑ |
| Previous / next round | D-pad ← / → | ← / → |
| Start screen (new game or resume) | View (Select) | Esc |

Starting or resuming a game with a key press or a tap switches to fullscreen
(browsers don't allow that from a controller). Leaving fullscreen, e.g. with Esc,
pauses the game.

On a tablet, tap the screen to start: buttons appear at the bottom of each round,
and groups are picked by tapping them. A key or controller press switches back.

After one visit the game also works offline. On an iPad, use Share → Add to Home
Screen to open it full-screen like an app. A new version is picked up on the next
visit with a connection, and shows after the next reload.

## License

[MIT](LICENSE). Song titles and artist names belong to their respective owners.
