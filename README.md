# Quizmas

An emoji song guessing game for a big screen and one game master.

```sh
npm install
npm run dev      # play locally
npm test         # check the song list and game logic
npm run build    # static site in dist/
```

The browser tests run the built game in Google Chrome, which must be installed:

```sh
npm run test:e2e     # every screen and control, about 20 seconds
npm run test:layout  # every round fits on TV and iPad screens, about 5 minutes
```

They also work while `npm run dev` is running. GitHub runs everything but the
layout sweep on every push.

Edit the songs in [src/songs.json](src/songs.json). Its format is described in
[src/songs.schema.json](src/songs.schema.json), which editors such as VS Code
use to check the file as you type. Run `npm test` afterwards: it also checks
that every clue has one or two emojis, which the schema cannot count.

Each round is either an artist and a song:

```json
{
  "artist": "Elvis Presley",
  "artistEmojis": "👑🎸",
  "difficulty": 3,
  "hints": ["EN", "Rock ’n’ roll", "1956", "USA"],
  "song": {"title": "Blue Suede Shoes", "emojis": "🔵👞"}
}
```

or two songs by the same artist, without `artistEmojis`:

```json
{
  "artist": "The Beatles",
  "difficulty": 9,
  "hints": ["EN", "Rock", "1966 & 1969", "UK"],
  "songs": [
    {"title": "Yellow Submarine", "emojis": "🟡🚢"},
    {"title": "Here Comes the Sun", "emojis": "👉☀️"}
  ]
}
```

The songs are divided into groups. At the start of a game you pick which groups
to play, and their rounds are dealt into one deck, roughly from easy to hard by
each round's `difficulty` (1 to 9).

A group with `"unlock": "robert"` only appears when the link ends in
`?unlock=robert`; `?unlock=robert&unlock=anna` unlocks several. The device then
remembers them, also after adding the game to the home screen. `?lock` hides
such groups again, and `?lock&unlock=robert` starts over with just one. In
`npm run dev`, every hidden group appears, marked with its word. This keeps a
group out of other people's games, but it isn't secret: the songs are in this
repo and in the app's code.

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

When picking groups, a controller ticks the focused group with A and goes to
the start button with →. On a keyboard, Space ticks the focused group, and
Enter moves to the start button from anywhere in the list; Enter there starts
the game.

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
