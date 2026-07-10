# Trat Math Adventure

A board-game style math game for 2–4 players. Answer questions to earn dice
rolls, hop along a winding trail through Trat province — Thailand's gem
mines, mangroves, and islands — and race to the summit of Koh Chang.

## Running it

The game loads `data/*.json` with `fetch()`, which most browsers block on
the `file://` protocol. Serve the folder over HTTP instead:

```bash
cd TratMathAdventure
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

(Any static server works — `npx serve`, VS Code's "Live Server", etc.)

## How to play

1. On the home screen, add 2–4 players, pick an avatar for each, and choose
   a difficulty.
2. On your turn, answer a math question. Correct answers earn a dice roll
   and bonus points for answer streaks.
3. Roll the dice and your token hops that many tiles along the trail.
4. Landing on a shrine tile (⛩️) draws a lucky card — a bonus, a setback,
   or an extra turn.
5. First player to reach the summit at the end of the trail wins. Every
   game's results are saved to the leaderboard (stored in this browser's
   `localStorage`, so it's local to this device).

## Project structure

- `index.html` — player setup and rules
- `game.html` — the board, dice, and turn flow
- `leaderboard.html` — saved scores for this device
- `css/` — theme (`style.css`), breakpoints (`responsive.css`), and
  keyframe animations (`animation.css`)
- `js/` — one module per concern: `players.js`, `questions.js`, `dice.js`,
  `board.js`, `score.js`, `animation.js`, and `game.js` (the controller
  that wires everything together)
- `data/` — `questions.json` (3 difficulty tiers), `places.json` (the 22
  board tiles), `luckycards.json` (shrine card effects)
- `assets/` — see the README in `images/` and `audio/` for how to swap in
  your own art or sound; the game currently uses emoji so it runs with
  zero external assets

## Customizing

- Add or edit questions in `data/questions.json` — each entry needs a
  unique `id`, a `q` string, a `choices` array, and an `answer` index.
- Add board tiles in `data/places.json`. Tile types are `start`, `normal`,
  `lucky`, and `finish`; `icon` maps to an emoji in `js/board.js`.
- Add lucky cards in `data/luckycards.json`. Supported `effect` values:
  `move` (amount can be negative), `points`, `skip`, `extraTurn`.
