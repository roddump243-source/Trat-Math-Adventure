/* ===========================================================
   Trat Math Adventure — responsive rules
   =========================================================== */

@media (max-width: 900px) {
  .setup-grid {
    grid-template-columns: 1fr;
  }
  .game-layout {
    grid-template-columns: 1fr;
  }
  .side-stack {
    flex-direction: row;
    flex-wrap: wrap;
  }
  .side-stack > .card {
    flex: 1 1 220px;
  }
}

@media (max-width: 640px) {
  .wrap { padding: 16px 12px 40px; }
  .hero { padding: 30px 20px; }
  .hero h1 { font-size: 1.6rem; }

  .board-row {
    gap: 6px;
    padding: 6px;
  }
  .tile .tile-name { display: none; }
  .tile .tile-icon { font-size: 1.1rem; }

  .choices-grid { grid-template-columns: 1fr; }

  .side-stack { flex-direction: column; }

  .player-row { flex-wrap: wrap; }
  .avatar-picker { order: 3; width: 100%; justify-content: flex-start; }

  .leaderboard-table th:nth-child(4),
  .leaderboard-table td:nth-child(4) { display: none; }
}

@media (max-width: 420px) {
  .dice { width: 62px; height: 62px; }
  .tile .tile-num { display: none; }
}

/* Respect reduced motion preference across the app */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}
