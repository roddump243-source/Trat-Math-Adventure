/* ===========================================================
   Trat Math Adventure — core stylesheet
   Theme: Trat province coastline — sea, mangrove, gem mines,
   fruit orchards. Snake-path board game for kids.
   =========================================================== */

@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&family=Fredoka:wght@500;600;700&display=swap');

:root {
  /* --- palette --- */
  --sea:        #0E7C7B;
  --sea-dark:   #0A5B5A;
  --sand:       #F0DDB2;
  --sand-light: #FBF6EA;
  --jade:       #1F6F54;
  --mango:      #FFB238;
  --mango-dark: #E89B1D;
  --coral:      #F2673D;
  --ink:        #0B2E2E;
  --white:      #FFFFFF;
  --purple:     #6B4E8E;

  /* --- type --- */
  --font-display: 'Baloo 2', system-ui, sans-serif;
  --font-body:    'Nunito', system-ui, sans-serif;
  --font-number:  'Fredoka', system-ui, sans-serif;

  /* --- misc --- */
  --radius-lg: 22px;
  --radius-md: 14px;
  --radius-sm: 8px;
  --shadow-soft: 0 8px 24px rgba(11, 46, 46, 0.14);
  --shadow-pop:  0 4px 0 rgba(11, 46, 46, 0.25);
}

* { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  min-height: 100%;
}

body {
  font-family: var(--font-body);
  color: var(--ink);
  background: var(--sand-light);
  background-image:
    radial-gradient(circle at 10% 8%, rgba(14,124,123,0.10) 0, transparent 45%),
    radial-gradient(circle at 92% 85%, rgba(255,178,56,0.14) 0, transparent 40%);
  line-height: 1.5;
}

h1, h2, h3, .display {
  font-family: var(--font-display);
  color: var(--sea-dark);
  margin: 0 0 0.4em;
}

a { color: var(--sea-dark); }

button {
  font-family: var(--font-display);
  cursor: pointer;
  border: none;
  border-radius: var(--radius-md);
  padding: 0.7em 1.4em;
  font-size: 1rem;
  font-weight: 700;
  background: var(--mango);
  color: var(--ink);
  box-shadow: var(--shadow-pop);
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
button:hover { transform: translateY(-2px); }
button:active { transform: translateY(1px); box-shadow: 0 2px 0 rgba(11,46,46,0.25); }
button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible {
  outline: 3px solid var(--sea);
  outline-offset: 2px;
}

button.btn-secondary {
  background: var(--white);
  color: var(--sea-dark);
  box-shadow: var(--shadow-pop);
}
button.btn-danger {
  background: var(--coral);
  color: var(--white);
}
button.btn-jade {
  background: var(--jade);
  color: var(--white);
}

.wrap {
  max-width: 1080px;
  margin: 0 auto;
  padding: 24px 20px 60px;
}

.card {
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  padding: 24px;
}

.eyebrow {
  font-family: var(--font-number);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.72rem;
  color: var(--jade);
  font-weight: 600;
}

/* ===========================================================
   INDEX / SETUP PAGE
   =========================================================== */

.hero {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: linear-gradient(160deg, var(--sea) 0%, var(--sea-dark) 100%);
  color: var(--white);
  padding: 44px 32px;
  margin-bottom: 28px;
  box-shadow: var(--shadow-soft);
}

.hero-wave {
  position: absolute;
  left: 0; right: 0; bottom: -2px;
  height: 60px;
  background: var(--sand-light);
  clip-path: polygon(0% 60%, 6% 45%, 12% 60%, 18% 45%, 24% 60%, 30% 45%, 36% 60%, 42% 45%, 48% 60%, 54% 45%, 60% 60%, 66% 45%, 72% 60%, 78% 45%, 84% 60%, 90% 45%, 96% 60%, 100% 50%, 100% 100%, 0% 100%);
}

.hero h1 {
  color: var(--white);
  font-size: clamp(2rem, 5vw, 3rem);
  max-width: 640px;
}

.hero p {
  max-width: 560px;
  color: #E9F6F5;
  font-size: 1.05rem;
}

.hero .eyebrow { color: var(--mango); }

.setup-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 20px;
  align-items: start;
}

.player-row {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 12px;
  padding: 10px;
  border-radius: var(--radius-md);
  background: var(--sand-light);
}

.player-row input[type="text"] {
  flex: 1;
  border: 2px solid transparent;
  background: var(--white);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 700;
  color: var(--ink);
}
.player-row input[type="text"]:focus {
  border-color: var(--sea);
  outline: none;
}

.avatar-swatch {
  width: 44px; height: 44px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.4rem;
  flex-shrink: 0;
  border: 3px solid var(--white);
  box-shadow: 0 0 0 2px var(--ink-soft, rgba(11,46,46,0.12));
}

.avatar-picker {
  display: flex;
  gap: 6px;
}
.avatar-picker button {
  padding: 0; width: 38px; height: 38px;
  border-radius: 50%;
  font-size: 1.2rem;
  box-shadow: none;
  background: var(--sand-light);
  display: flex; align-items: center; justify-content: center;
}
.avatar-picker button.selected {
  background: var(--mango);
  box-shadow: 0 0 0 3px var(--sea-dark) inset;
}

.setup-options label {
  display: block;
  font-weight: 700;
  margin: 14px 0 6px;
  font-size: 0.9rem;
  color: var(--sea-dark);
}
.setup-options select {
  width: 100%;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 2px solid var(--sand);
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 1rem;
  background: var(--white);
  color: var(--ink);
}

.setup-actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.side-panel h3 { margin-top: 0; }
.side-panel .rule-item {
  display: flex; gap: 10px; margin-bottom: 12px; font-size: 0.92rem;
}
.side-panel .rule-icon { font-size: 1.3rem; }

.top-nav {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 18px;
}
.top-nav .brand {
  font-family: var(--font-display);
  font-weight: 800;
  color: var(--sea-dark);
  font-size: 1.3rem;
  display: flex; align-items: center; gap: 8px;
}

/* ===========================================================
   GAME PAGE
   =========================================================== */

.game-layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 18px;
}

.board-panel {
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  padding: 20px;
  position: relative;
  overflow: hidden;
}

.board-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.board-row {
  display: flex;
  gap: 10px;
  position: relative;
  background: linear-gradient(90deg, var(--sand) 0%, var(--sand) 100%);
  border-radius: 999px;
  padding: 8px;
}
.board-row.reverse { flex-direction: row-reverse; }

.tile {
  flex: 1;
  min-width: 0;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-md);
  background: var(--white);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  box-shadow: 0 2px 0 rgba(11,46,46,0.12);
  border: 2px solid transparent;
}
.tile.type-lucky { background: #F1E7FA; border-color: var(--purple); }
.tile.type-start { background: #E3F3E9; border-color: var(--jade); }
.tile.type-finish { background: #FFE9CF; border-color: var(--mango-dark); }

.tile .tile-num {
  position: absolute;
  top: 3px; left: 5px;
  font-family: var(--font-number);
  font-size: 0.6rem;
  font-weight: 700;
  color: var(--sea-dark);
  opacity: 0.6;
}
.tile .tile-icon { font-size: 1.35rem; line-height: 1; }
.tile .tile-name {
  font-size: 0.52rem;
  font-weight: 700;
  text-align: center;
  color: var(--ink);
  margin-top: 2px;
  padding: 0 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;
}

.tokens-layer {
  position: absolute;
  bottom: 2px;
  display: flex;
  gap: 2px;
  flex-wrap: wrap;
  justify-content: center;
}
.token {
  width: 16px; height: 16px;
  border-radius: 50%;
  border: 2px solid var(--white);
  box-shadow: 0 1px 3px rgba(0,0,0,0.35);
}

.side-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.players-card .player-chip {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 10px;
  border-radius: var(--radius-md);
  margin-bottom: 8px;
  background: var(--sand-light);
  border: 2px solid transparent;
}
.players-card .player-chip.active {
  border-color: var(--mango);
  background: #FFF4E0;
}
.players-card .chip-avatar {
  width: 34px; height: 34px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem;
  flex-shrink: 0;
}
.players-card .chip-info { flex: 1; min-width: 0; }
.players-card .chip-name {
  font-weight: 800; font-size: 0.92rem;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.players-card .chip-score {
  font-family: var(--font-number);
  font-size: 0.8rem; color: var(--sea-dark);
}

.dice-card { text-align: center; }
.dice {
  width: 74px; height: 74px;
  margin: 10px auto;
  background: var(--white);
  border-radius: 16px;
  border: 3px solid var(--sea-dark);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  padding: 10px;
  box-shadow: var(--shadow-pop);
}
.dice .pip {
  width: 12px; height: 12px;
  border-radius: 50%;
  background: var(--ink);
  opacity: 0;
  justify-self: center;
  align-self: center;
}

.status-line {
  font-weight: 700;
  color: var(--sea-dark);
  min-height: 1.4em;
}

/* Question modal */
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(11, 46, 46, 0.55);
  display: flex; align-items: center; justify-content: center;
  z-index: 50;
  padding: 20px;
}
.modal-overlay.hidden { display: none; }

.modal-box {
  background: var(--white);
  border-radius: var(--radius-lg);
  max-width: 480px;
  width: 100%;
  padding: 28px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.35);
}

.question-text {
  font-family: var(--font-display);
  font-size: 1.35rem;
  color: var(--ink);
  margin-bottom: 18px;
}

.choices-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.choice-btn {
  background: var(--sand-light);
  color: var(--ink);
  box-shadow: none;
  border: 2px solid var(--sand);
  font-family: var(--font-number);
  font-size: 1.05rem;
}
.choice-btn.correct { background: #CDEBD8; border-color: var(--jade); }
.choice-btn.wrong { background: #FBD8CB; border-color: var(--coral); }

.lucky-modal .modal-box { text-align: center; background: #F1E7FA; }
.lucky-modal .card-title { color: var(--purple); font-size: 1.6rem; }

.winner-modal .modal-box { text-align: center; }
.winner-modal .trophy { font-size: 3.4rem; }

/* ===========================================================
   LEADERBOARD PAGE
   =========================================================== */

.leaderboard-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 12px;
}
.leaderboard-table th, .leaderboard-table td {
  text-align: left;
  padding: 12px 14px;
}
.leaderboard-table thead th {
  font-family: var(--font-number);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--sea-dark);
  border-bottom: 2px solid var(--sand);
}
.leaderboard-table tbody tr:nth-child(odd) { background: var(--sand-light); }
.leaderboard-table tbody tr:first-child { background: #FFF1D6; font-weight: 800; }
.leaderboard-table td.rank { font-family: var(--font-number); color: var(--sea-dark); }
.leaderboard-table td.score { font-family: var(--font-number); font-weight: 700; }

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: var(--sea-dark);
}
.empty-state .big-icon { font-size: 2.6rem; display: block; margin-bottom: 8px; }
