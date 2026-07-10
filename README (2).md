# assets/audio

No sound files ship with this build. To add sound effects (dice roll,
correct/wrong answer, lucky card, win fanfare):

1. Drop `.mp3` or `.ogg` files here, e.g. `roll.mp3`, `correct.mp3`.
2. In `game.js`, play them defensively so a missing file never breaks the
   game:

```js
function playSfx(name) {
  try {
    new Audio("assets/audio/" + name).play();
  } catch (err) {
    /* ignore missing/blocked audio */
  }
}
```
