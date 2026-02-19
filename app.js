const PIECE_FALLBACK = {
  wp: "\u2659", wr: "\u2656", wn: "\u2658", wb: "\u2657", wq: "\u2655", wk: "\u2654",
  bp: "\u265F", br: "\u265C", bn: "\u265E", bb: "\u265D", bq: "\u265B", bk: "\u265A"
};

const PIECE_IMG_WALNUT = {
  wp: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wp.png",
  wr: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wr.png",
  wn: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wn.png",
  wb: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wb.png",
  wq: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wq.png",
  wk: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wk.png",
  bp: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bp.png",
  br: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/br.png",
  bn: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bn.png",
  bb: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bb.png",
  bq: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bq.png",
  bk: "https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bk.png"
};

const AURORA_PIECE_BASE = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const PIECE_IMG_AURORA = {
  wp: `${AURORA_PIECE_BASE}Chess_plt45.svg`,
  wr: `${AURORA_PIECE_BASE}Chess_rlt45.svg`,
  wn: `${AURORA_PIECE_BASE}Chess_nlt45.svg`,
  wb: `${AURORA_PIECE_BASE}Chess_blt45.svg`,
  wq: `${AURORA_PIECE_BASE}Chess_qlt45.svg`,
  wk: `${AURORA_PIECE_BASE}Chess_klt45.svg`,
  bp: `${AURORA_PIECE_BASE}Chess_pdt45.svg`,
  br: `${AURORA_PIECE_BASE}Chess_rdt45.svg`,
  bn: `${AURORA_PIECE_BASE}Chess_ndt45.svg`,
  bb: `${AURORA_PIECE_BASE}Chess_bdt45.svg`,
  bq: `${AURORA_PIECE_BASE}Chess_qdt45.svg`,
  bk: `${AURORA_PIECE_BASE}Chess_kdt45.svg`
};

const LICHESS_PIECE_BASE = "https://lichess1.org/assets/piece/alpha/";
const PIECE_IMG_CARS = {
  // "Cars" theme uses a crisp SVG chess set (Lichess "alpha").
  wp: `${LICHESS_PIECE_BASE}wP.svg`,
  wr: `${LICHESS_PIECE_BASE}wR.svg`,
  wn: `${LICHESS_PIECE_BASE}wN.svg`,
  wb: `${LICHESS_PIECE_BASE}wB.svg`,
  wq: `${LICHESS_PIECE_BASE}wQ.svg`,
  wk: `${LICHESS_PIECE_BASE}wK.svg`,
  bp: `${LICHESS_PIECE_BASE}bP.svg`,
  br: `${LICHESS_PIECE_BASE}bR.svg`,
  bn: `${LICHESS_PIECE_BASE}bN.svg`,
  bb: `${LICHESS_PIECE_BASE}bB.svg`,
  bq: `${LICHESS_PIECE_BASE}bQ.svg`,
  bk: `${LICHESS_PIECE_BASE}bK.svg`
};

const LICHESS_CBURNETT_BASE = "https://lichess1.org/assets/piece/cburnett/";
const PIECE_IMG_MIDNIGHT = {
  // "Midnight" theme uses the classic Lichess "cburnett" SVG set.
  wp: `${LICHESS_CBURNETT_BASE}wP.svg`,
  wr: `${LICHESS_CBURNETT_BASE}wR.svg`,
  wn: `${LICHESS_CBURNETT_BASE}wN.svg`,
  wb: `${LICHESS_CBURNETT_BASE}wB.svg`,
  wq: `${LICHESS_CBURNETT_BASE}wQ.svg`,
  wk: `${LICHESS_CBURNETT_BASE}wK.svg`,
  bp: `${LICHESS_CBURNETT_BASE}bP.svg`,
  br: `${LICHESS_CBURNETT_BASE}bR.svg`,
  bn: `${LICHESS_CBURNETT_BASE}bN.svg`,
  bb: `${LICHESS_CBURNETT_BASE}bB.svg`,
  bq: `${LICHESS_CBURNETT_BASE}bQ.svg`,
  bk: `${LICHESS_CBURNETT_BASE}bK.svg`
};

const LICHESS_MAESTRO_BASE = "https://lichess1.org/assets/piece/maestro/";
const PIECE_IMG_MATH = {
  // "Math" theme uses a fresh, distinct SVG set (Lichess "maestro").
  wp: `${LICHESS_MAESTRO_BASE}wP.svg`,
  wr: `${LICHESS_MAESTRO_BASE}wR.svg`,
  wn: `${LICHESS_MAESTRO_BASE}wN.svg`,
  wb: `${LICHESS_MAESTRO_BASE}wB.svg`,
  wq: `${LICHESS_MAESTRO_BASE}wQ.svg`,
  wk: `${LICHESS_MAESTRO_BASE}wK.svg`,
  bp: `${LICHESS_MAESTRO_BASE}bP.svg`,
  br: `${LICHESS_MAESTRO_BASE}bR.svg`,
  bn: `${LICHESS_MAESTRO_BASE}bN.svg`,
  bb: `${LICHESS_MAESTRO_BASE}bB.svg`,
  bq: `${LICHESS_MAESTRO_BASE}bQ.svg`,
  bk: `${LICHESS_MAESTRO_BASE}bK.svg`
};

const LICHESS_MERIDA_BASE = "https://lichess1.org/assets/piece/merida/";
const PIECE_IMG_FOREST = {
  // "Forest" theme uses the Lichess "merida" SVG set.
  wp: `${LICHESS_MERIDA_BASE}wP.svg`,
  wr: `${LICHESS_MERIDA_BASE}wR.svg`,
  wn: `${LICHESS_MERIDA_BASE}wN.svg`,
  wb: `${LICHESS_MERIDA_BASE}wB.svg`,
  wq: `${LICHESS_MERIDA_BASE}wQ.svg`,
  wk: `${LICHESS_MERIDA_BASE}wK.svg`,
  bp: `${LICHESS_MERIDA_BASE}bP.svg`,
  br: `${LICHESS_MERIDA_BASE}bR.svg`,
  bn: `${LICHESS_MERIDA_BASE}bN.svg`,
  bb: `${LICHESS_MERIDA_BASE}bB.svg`,
  bq: `${LICHESS_MERIDA_BASE}bQ.svg`,
  bk: `${LICHESS_MERIDA_BASE}bK.svg`
};

const LICHESS_STAUNTY_BASE = "https://lichess1.org/assets/piece/staunty/";
const PIECE_IMG_DESERT = {
  // "Desert" theme uses the Lichess "staunty" SVG set.
  wp: `${LICHESS_STAUNTY_BASE}wP.svg`,
  wr: `${LICHESS_STAUNTY_BASE}wR.svg`,
  wn: `${LICHESS_STAUNTY_BASE}wN.svg`,
  wb: `${LICHESS_STAUNTY_BASE}wB.svg`,
  wq: `${LICHESS_STAUNTY_BASE}wQ.svg`,
  wk: `${LICHESS_STAUNTY_BASE}wK.svg`,
  bp: `${LICHESS_STAUNTY_BASE}bP.svg`,
  br: `${LICHESS_STAUNTY_BASE}bR.svg`,
  bn: `${LICHESS_STAUNTY_BASE}bN.svg`,
  bb: `${LICHESS_STAUNTY_BASE}bB.svg`,
  bq: `${LICHESS_STAUNTY_BASE}bQ.svg`,
  bk: `${LICHESS_STAUNTY_BASE}bK.svg`
};

const LICHESS_PIROUETTI_BASE = "https://lichess1.org/assets/piece/pirouetti/";
const PIECE_IMG_OCEAN = {
  // "Ocean" theme uses the Lichess "pirouetti" SVG set.
  wp: `${LICHESS_PIROUETTI_BASE}wP.svg`,
  wr: `${LICHESS_PIROUETTI_BASE}wR.svg`,
  wn: `${LICHESS_PIROUETTI_BASE}wN.svg`,
  wb: `${LICHESS_PIROUETTI_BASE}wB.svg`,
  wq: `${LICHESS_PIROUETTI_BASE}wQ.svg`,
  wk: `${LICHESS_PIROUETTI_BASE}wK.svg`,
  bp: `${LICHESS_PIROUETTI_BASE}bP.svg`,
  br: `${LICHESS_PIROUETTI_BASE}bR.svg`,
  bn: `${LICHESS_PIROUETTI_BASE}bN.svg`,
  bb: `${LICHESS_PIROUETTI_BASE}bB.svg`,
  bq: `${LICHESS_PIROUETTI_BASE}bQ.svg`,
  bk: `${LICHESS_PIROUETTI_BASE}bK.svg`
};

const LICHESS_FANTASY_BASE = "https://lichess1.org/assets/piece/fantasy/";
const PIECE_IMG_GALAXY = {
  // "Galaxy" theme uses the Lichess "fantasy" SVG set.
  wp: `${LICHESS_FANTASY_BASE}wP.svg`,
  wr: `${LICHESS_FANTASY_BASE}wR.svg`,
  wn: `${LICHESS_FANTASY_BASE}wN.svg`,
  wb: `${LICHESS_FANTASY_BASE}wB.svg`,
  wq: `${LICHESS_FANTASY_BASE}wQ.svg`,
  wk: `${LICHESS_FANTASY_BASE}wK.svg`,
  bp: `${LICHESS_FANTASY_BASE}bP.svg`,
  br: `${LICHESS_FANTASY_BASE}bR.svg`,
  bn: `${LICHESS_FANTASY_BASE}bN.svg`,
  bb: `${LICHESS_FANTASY_BASE}bB.svg`,
  bq: `${LICHESS_FANTASY_BASE}bQ.svg`,
  bk: `${LICHESS_FANTASY_BASE}bK.svg`
};

const LICHESS_SPATIAL_BASE = "https://lichess1.org/assets/piece/spatial/";
const PIECE_IMG_NEON = {
  // "Neon" theme uses the Lichess "spatial" SVG set.
  wp: `${LICHESS_SPATIAL_BASE}wP.svg`,
  wr: `${LICHESS_SPATIAL_BASE}wR.svg`,
  wn: `${LICHESS_SPATIAL_BASE}wN.svg`,
  wb: `${LICHESS_SPATIAL_BASE}wB.svg`,
  wq: `${LICHESS_SPATIAL_BASE}wQ.svg`,
  wk: `${LICHESS_SPATIAL_BASE}wK.svg`,
  bp: `${LICHESS_SPATIAL_BASE}bP.svg`,
  br: `${LICHESS_SPATIAL_BASE}bR.svg`,
  bn: `${LICHESS_SPATIAL_BASE}bN.svg`,
  bb: `${LICHESS_SPATIAL_BASE}bB.svg`,
  bq: `${LICHESS_SPATIAL_BASE}bQ.svg`,
  bk: `${LICHESS_SPATIAL_BASE}bK.svg`
};

function svgDataUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(String(svg).trim())}`;
}

function marbleCoinSvg({ symbol, fill, stroke, symbolFill }) {
  return svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="g" cx="32%" cy="28%" r="80%">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.65" />
          <stop offset="0.55" stop-color="#ffffff" stop-opacity="0.12" />
          <stop offset="1" stop-color="#000000" stop-opacity="0.12" />
        </radialGradient>
        <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#000000" flood-opacity="0.28"/>
        </filter>
      </defs>
      <circle cx="50" cy="50" r="38" fill="${fill}" stroke="${stroke}" stroke-width="4" filter="url(#s)"/>
      <circle cx="50" cy="50" r="32" fill="url(#g)" opacity="0.95"/>
      <path d="M20 52c18-10 32 16 60 2" stroke="#ffffff" stroke-opacity="0.22" stroke-width="3" fill="none" stroke-linecap="round"/>
      <text x="50" y="69" text-anchor="middle"
        font-family="Segoe UI Symbol, Apple Symbols, Noto Sans Symbols2, Arial Unicode MS, sans-serif"
        font-size="48" font-weight="700" fill="${symbolFill}">${symbol}</text>
    </svg>
  `);
}

const PIECE_IMG_MARBLE = {
  // "Marble" theme uses an embedded SVG coin piece set (no external URLs).
  wp: marbleCoinSvg({ symbol: "♙", fill: "#f7f7fb", stroke: "#3d3f46", symbolFill: "#1a1a1f" }),
  wr: marbleCoinSvg({ symbol: "♖", fill: "#f7f7fb", stroke: "#3d3f46", symbolFill: "#1a1a1f" }),
  wn: marbleCoinSvg({ symbol: "♘", fill: "#f7f7fb", stroke: "#3d3f46", symbolFill: "#1a1a1f" }),
  wb: marbleCoinSvg({ symbol: "♗", fill: "#f7f7fb", stroke: "#3d3f46", symbolFill: "#1a1a1f" }),
  wq: marbleCoinSvg({ symbol: "♕", fill: "#f7f7fb", stroke: "#3d3f46", symbolFill: "#1a1a1f" }),
  wk: marbleCoinSvg({ symbol: "♔", fill: "#f7f7fb", stroke: "#3d3f46", symbolFill: "#1a1a1f" }),
  bp: marbleCoinSvg({ symbol: "♟", fill: "#1b1c22", stroke: "#f0f0f6", symbolFill: "#f5f5fb" }),
  br: marbleCoinSvg({ symbol: "♜", fill: "#1b1c22", stroke: "#f0f0f6", symbolFill: "#f5f5fb" }),
  bn: marbleCoinSvg({ symbol: "♞", fill: "#1b1c22", stroke: "#f0f0f6", symbolFill: "#f5f5fb" }),
  bb: marbleCoinSvg({ symbol: "♝", fill: "#1b1c22", stroke: "#f0f0f6", symbolFill: "#f5f5fb" }),
  bq: marbleCoinSvg({ symbol: "♛", fill: "#1b1c22", stroke: "#f0f0f6", symbolFill: "#f5f5fb" }),
  bk: marbleCoinSvg({ symbol: "♚", fill: "#1b1c22", stroke: "#f0f0f6", symbolFill: "#f5f5fb" })
};

const boardEl = document.getElementById("board");
const turnEl = document.getElementById("turn");
const statusEl = document.getElementById("status");
const newGameBtn = document.getElementById("newGame");
const flipBoardBtn = document.getElementById("flipBoard");
const vsComputerBtn = document.getElementById("vsComputer");
const themeToggleBtn = document.getElementById("toggleTheme");
const computerRatingEl = document.getElementById("computerRating");
const ratingValueEl = document.getElementById("ratingValue");
const toggleSoundBtn = document.getElementById("toggleSound");
const soundVolumeEl = document.getElementById("soundVolume");
const volumeValueEl = document.getElementById("volumeValue");
const moveHistoryEl = document.getElementById("moveHistory");
const undoMoveBtn = document.getElementById("undoMove");
const redoMoveBtn = document.getElementById("redoMove");
const downloadPgnBtn = document.getElementById("downloadPgn");
const toggleColorBtn = document.getElementById("toggleColor");
const resignBtn = document.getElementById("resignGame");
const offerDrawBtn = document.getElementById("offerDraw");
const confettiCanvasEl = document.getElementById("confettiCanvas");

// Start-game modal elements (see index.html).
const startModalEl = document.getElementById("startModal");
const startGameFormEl = document.getElementById("startGameForm");
const startModalErrorEl = document.getElementById("startModalError");
const startRatingSectionEl = document.getElementById("startRatingSection");
const startRatingEl = document.getElementById("startRating");
const startRatingValueEl = document.getElementById("startRatingValue");
const startModeComputerEl = document.getElementById("modeComputer");
const startModeHumanEl = document.getElementById("modeHuman");
const startColorWhiteEl = document.getElementById("startColorWhite");
const startColorBlackEl = document.getElementById("startColorBlack");
const appMainEl = document.querySelector("main.app");

// Result / draw modals (see index.html).
const resultModalEl = document.getElementById("resultModal");
const resultModalTitleEl = document.getElementById("resultModalTitle");
const resultModalMessageEl = document.getElementById("resultModalMessage");
const resultCloseBtn = document.getElementById("resultClose");
const resultNewGameBtn = document.getElementById("resultNewGame");

const drawModalEl = document.getElementById("drawModal");
const drawModalMessageEl = document.getElementById("drawModalMessage");
const drawAcceptBtn = document.getElementById("drawAccept");
const drawDeclineBtn = document.getElementById("drawDecline");

const THEME_KEY = "chess_theme";
const PLAYER_COLOR_KEY = "chess_player_color";
const SOUND_ENABLED_KEY = "chess_sound_enabled";
const SOUND_VOLUME_KEY = "chess_sound_volume";
const MOVE_HISTORY_SCROLL_PADDING_PX = 14;
const THEMES = [
  { id: "walnut", label: "Walnut" },
  { id: "aurora", label: "Aurora" },
  { id: "cars", label: "Cars" },
  { id: "midnight", label: "Midnight" },
  { id: "math", label: "Math" },
  { id: "forest", label: "Forest" },
  { id: "desert", label: "Desert" },
  { id: "ocean", label: "Ocean" },
  { id: "galaxy", label: "Galaxy" },
  { id: "neon", label: "Neon" },
  { id: "marble", label: "Marble" }
];

let soundEnabled = true;
let soundVolume = 0.6;
let audioContext = null;
let audioUnlocked = false;

// Move history state (a "timeline" like Chess.com/Lichess).
// - `timelineMoves`: list of ply moves from the start position.
// - `timelineFens`: FEN after N plies, where `timelineFens[0]` is the starting position.
// - `timelineCursor`: how many plies are currently applied (supports undo/redo & jump).
let timelineMoves = [];
let timelineFens = [];
let timelineCursor = 0;
let chessjs = null;

function restartAnimation(el, className) {
  if (!el) return;
  el.classList.remove(className);
  // Force reflow so the animation can restart even with the same class.
  void el.offsetWidth;
  el.classList.add(className);
}

function getSquareEl(r, c) {
  return boardEl?.querySelector?.(`.square[data-r="${r}"][data-c="${c}"]`) || null;
}

function findKing(src, color) {
  const king = `${color}k`;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (src[r][c] === king) return { r, c };
    }
  }
  return null;
}

/**
 * Win celebration (subtle confetti + crown)
 * ----------------------------------------
 * Requirements:
 * - Confetti triggers ONLY on checkmate or resignation.
 * - Never triggers on draws/stalemate/repetition.
 * - Short, elegant side bursts; auto-stops after ~1.7s.
 * - Board is frozen (gameOver=true) and the winner crown is painted BEFORE confetti starts.
 *
 * Implementation notes:
 * - We keep this modular and data-driven: callers set `gameOverMeta` once, then `render()` handles crown,
 *   and `queueWinCelebrationIfNeeded()` handles a one-time confetti burst.
 */
let gameOverSeq = 0;
let celebratedGameOverSeq = 0;
let gameOverMeta = { seq: 0, reason: null, winner: null };

function clearGameOverMeta() {
  gameOverMeta = { seq: 0, reason: null, winner: null };
  celebratedGameOverSeq = 0;
  gameOverSeq = 0;
}

function setGameOverMeta(reason, winner) {
  gameOverSeq += 1;
  gameOverMeta = {
    seq: gameOverSeq,
    reason: reason || null,
    winner: winner || null
  };
}

function createWinnerCrownEl() {
  // Avoid SVG id collisions if the board is re-rendered frequently.
  createWinnerCrownEl.seq = (createWinnerCrownEl.seq || 0) + 1;
  const gradientId = `crownGold-${createWinnerCrownEl.seq}`;

  const el = document.createElement("span");
  el.className = "winner-crown";
  el.setAttribute("aria-hidden", "true");

  // Simple, premium-looking SVG crown (no emoji). Kept inline for consistency across OS/browser fonts.
  el.innerHTML = `
    <svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="${gradientId}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff3c7"/>
          <stop offset="0.45" stop-color="#f7d37a"/>
          <stop offset="1" stop-color="#d8a545"/>
        </linearGradient>
      </defs>
      <path d="M6 16 L16 6 L26 18 L32 6 L38 18 L48 6 L58 16 L54 34 H10 Z" fill="url(#${gradientId})" />
      <path d="M12 30 H52" stroke="rgba(35,20,10,0.35)" stroke-width="2" stroke-linecap="round" />
      <circle cx="16" cy="6" r="3" fill="#fff6d7" opacity="0.85"/>
      <circle cx="32" cy="6" r="3" fill="#fff6d7" opacity="0.9"/>
      <circle cx="48" cy="6" r="3" fill="#fff6d7" opacity="0.85"/>
    </svg>
  `.trim();

  return el;
}

function getConfettiInstance() {
  const confettiFactory = window.confetti;
  if (typeof confettiFactory !== "function") return null;

  // Memoize a single instance to keep things lightweight.
  if (!getConfettiInstance.instance) {
    // Prefer our fixed, pointer-events:none canvas so the effect doesn't affect layout and can sit above modals.
    const canvas = confettiCanvasEl || null;
    getConfettiInstance.instance = confettiFactory.create(canvas, { resize: true, useWorker: true });
  }
  return getConfettiInstance.instance;
}

function playPremiumSideConfettiBurst(confetti) {
  const durationMs = 1750; // 1.5–2.0s requirement
  const colors = ["#f7d37a", "#fff2d0", "#d8a545", "#ffffff"];
  const scalar = 0.85;

  const fireSide = (side) => {
    const left = side === "left";
    confetti({
      particleCount: 18,
      angle: left ? 28 : 152,
      spread: 52,
      startVelocity: 40,
      decay: 0.92,
      gravity: 1.1,
      drift: left ? 0.6 : -0.6,
      ticks: 120,
      scalar,
      colors,
      origin: { x: left ? 0 : 1, y: 0.58 }
    });
  };

  // Short, elegant bursts from both sides (staggered slightly).
  const t0 = performance.now();
  const schedule = (delayMs, fn) => setTimeout(fn, delayMs);
  schedule(0, () => (performance.now() - t0 < durationMs ? fireSide("left") : null));
  schedule(0, () => (performance.now() - t0 < durationMs ? fireSide("right") : null));
  schedule(220, () => (performance.now() - t0 < durationMs ? fireSide("left") : null));
  schedule(260, () => (performance.now() - t0 < durationMs ? fireSide("right") : null));
  schedule(520, () => (performance.now() - t0 < durationMs ? fireSide("left") : null));
  schedule(560, () => (performance.now() - t0 < durationMs ? fireSide("right") : null));

  // Ensure the canvas is cleared after the effect finishes.
  setTimeout(() => confetti.reset(), durationMs + 50);
}

function queueWinCelebrationIfNeeded() {
  const { seq, reason, winner } = gameOverMeta || {};
  if (!seq || seq === celebratedGameOverSeq) return;

  // Only celebrate real wins.
  if (reason !== "checkmate" && reason !== "resignation") return;
  if (!winner) return;

  const confetti = getConfettiInstance();
  if (!confetti) return;

  // Mark as celebrated now (so re-renders / board flips don't re-trigger).
  celebratedGameOverSeq = seq;

  // Wait for the crown to be painted before the confetti begins (2 RAFs = next paint).
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      playPremiumSideConfettiBurst(confetti);
    });
  });
}

function playMoveAnimation(last, meta) {
  if (!last) return;
  const fromEl = getSquareEl(last.from.r, last.from.c);
  const toEl = getSquareEl(last.to.r, last.to.c);
  if (fromEl) fromEl.classList.add("from-flash");
  if (toEl) toEl.classList.add("to-flash");

  if (meta?.capture && toEl) {
    toEl.classList.add("was-capture");
    setTimeout(() => toEl.classList.remove("was-capture"), 620);
  }

  if (meta?.check) {
    const kingLoc = findKing(board, turn);
    const kingEl = kingLoc ? getSquareEl(kingLoc.r, kingLoc.c) : null;
    if (kingEl) {
      kingEl.classList.add("check-pulse");
      setTimeout(() => kingEl.classList.remove("check-pulse"), 900);
    }
  }

  // These are short-lived classes; clear them so rapid re-renders don't accumulate.
  setTimeout(() => {
    if (fromEl) fromEl.classList.remove("from-flash");
    if (toEl) toEl.classList.remove("to-flash");
  }, 520);
}

function pieceImageMapForCurrentTheme() {
  const theme = document.body?.dataset?.theme || THEMES[0].id;
  if (theme === "aurora") return PIECE_IMG_AURORA;
  if (theme === "cars") return PIECE_IMG_CARS;
  if (theme === "midnight") return PIECE_IMG_MIDNIGHT;
  if (theme === "math") return PIECE_IMG_MATH;
  if (theme === "forest") return PIECE_IMG_FOREST;
  if (theme === "desert") return PIECE_IMG_DESERT;
  if (theme === "ocean") return PIECE_IMG_OCEAN;
  if (theme === "galaxy") return PIECE_IMG_GALAXY;
  if (theme === "neon") return PIECE_IMG_NEON;
  if (theme === "marble") return PIECE_IMG_MARBLE;
  return PIECE_IMG_WALNUT;
}

function pieceImageUrl(piece) {
  const map = pieceImageMapForCurrentTheme();
  return map[piece] || PIECE_IMG_WALNUT[piece] || "";
}

function setTheme(themeId) {
  const found = THEMES.find(t => t.id === themeId) || THEMES[0];
  document.body.dataset.theme = found.id;
  if (themeToggleBtn) {
    themeToggleBtn.textContent = `Theme: ${found.label}`;
    themeToggleBtn.setAttribute("aria-label", "Change theme");
  }
  try {
    localStorage.setItem(THEME_KEY, found.id);
  } catch (_) {}

  if (Array.isArray(board) && board.length === 8) render();
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch (_) {}
  setTheme(saved || THEMES[0].id);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      playUiClick();
      const current = document.body.dataset.theme || THEMES[0].id;
      const idx = Math.max(0, THEMES.findIndex(t => t.id === current));
      const next = THEMES[(idx + 1) % THEMES.length];
      setTheme(next.id);
    });
  }
}

function clamp01(n) {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

function ensureAudioContext() {
  if (audioContext) return audioContext;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  audioContext = new Ctx();
  return audioContext;
}

async function unlockAudioContext() {
  if (audioUnlocked) return true;
  const ctx = ensureAudioContext();
  if (!ctx) return false;
  try {
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    // Prime the graph on first user interaction in some browsers.
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);
    const osc = ctx.createOscillator();
    osc.frequency.value = 440;
    osc.connect(gain);
    osc.start();
    osc.stop(ctx.currentTime + 0.01);
    audioUnlocked = true;
    return true;
  } catch (_) {
    return false;
  }
}

function saveSoundSettings() {
  try {
    localStorage.setItem(SOUND_ENABLED_KEY, soundEnabled ? "1" : "0");
    localStorage.setItem(SOUND_VOLUME_KEY, String(Math.round(soundVolume * 100)));
  } catch (_) {}
}

function updateSoundUi() {
  if (toggleSoundBtn) {
    toggleSoundBtn.textContent = `Sound: ${soundEnabled ? "On" : "Off"}`;
    toggleSoundBtn.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
  }
  if (soundVolumeEl) {
    soundVolumeEl.value = String(Math.round(soundVolume * 100));
  }
  if (volumeValueEl) {
    volumeValueEl.textContent = `${Math.round(soundVolume * 100)}%`;
  }
}

function playTone(freq, durationMs, { type = "sine", delayMs = 0, gain = 1, force = false } = {}) {
  if (!force && !soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    try {
      void ctx.resume();
    } catch (_) {}
  }

  const startAt = ctx.currentTime + delayMs / 1000;
  const durationSec = Math.max(0.01, durationMs / 1000);
  const finalGain = Math.max(0.0001, Math.min(0.25, clamp01(soundVolume) * gain));

  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startAt);

  amp.gain.setValueAtTime(0.0001, startAt);
  amp.gain.exponentialRampToValueAtTime(finalGain, startAt + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

  osc.connect(amp);
  amp.connect(ctx.destination);

  try {
    osc.start(startAt);
    osc.stop(startAt + durationSec + 0.02);
  } catch (_) {}

  osc.onended = () => {
    try {
      osc.disconnect();
      amp.disconnect();
    } catch (_) {}
  };
}

function playUiClick(force = false) {
  playTone(560, 22, { type: "triangle", gain: 0.7, force });
}

function playNewGameSound() {
  playTone(392, 70, { type: "sine", gain: 0.55, delayMs: 0 });
  playTone(523.25, 70, { type: "sine", gain: 0.55, delayMs: 60 });
  playTone(659.25, 90, { type: "sine", gain: 0.55, delayMs: 120 });
}

function playMoveSound(meta) {
  if (!meta) return;

  if (meta.checkmate) {
    playTone(440, 90, { type: "sine", gain: 0.85, delayMs: 0 });
    playTone(349.23, 110, { type: "sine", gain: 0.85, delayMs: 110 });
    playTone(261.63, 150, { type: "sine", gain: 0.85, delayMs: 240 });
    return;
  }

  if (meta.stalemate) {
    playTone(330, 90, { type: "triangle", gain: 0.7, delayMs: 0 });
    playTone(330, 90, { type: "triangle", gain: 0.7, delayMs: 140 });
    return;
  }

  if (meta.capture) {
    playTone(220, 80, { type: "square", gain: 0.65, delayMs: 0 });
    playTone(110, 60, { type: "triangle", gain: 0.55, delayMs: 40 });
  } else {
    playTone(520, 38, { type: "sine", gain: 0.45, delayMs: 0 });
  }

  if (meta.promotion) {
    playTone(740, 70, { type: "sine", gain: 0.6, delayMs: 110 });
    playTone(988, 90, { type: "sine", gain: 0.6, delayMs: 190 });
  }

  if (meta.check) {
    playTone(988, 80, { type: "sine", gain: 0.7, delayMs: 120 });
  }
}

function initSound() {
  let enabledSaved = null;
  let volSaved = null;
  try {
    enabledSaved = localStorage.getItem(SOUND_ENABLED_KEY);
    volSaved = localStorage.getItem(SOUND_VOLUME_KEY);
  } catch (_) {}

  if (enabledSaved === "0") soundEnabled = false;
  if (enabledSaved === "1") soundEnabled = true;

  if (volSaved != null) {
    const v = Number(volSaved);
    if (Number.isFinite(v)) soundVolume = clamp01(v / 100);
  }

  updateSoundUi();

  const unlockOnce = () => void unlockAudioContext();
  window.addEventListener("pointerdown", unlockOnce, { once: true, capture: true });
  window.addEventListener("keydown", unlockOnce, { once: true, capture: true });

  if (toggleSoundBtn) {
    toggleSoundBtn.addEventListener("click", async () => {
      await unlockAudioContext();
      const wasEnabled = soundEnabled;
      if (wasEnabled) playUiClick(true);
      soundEnabled = !soundEnabled;
      saveSoundSettings();
      updateSoundUi();
      if (soundEnabled) playUiClick();
    });
  }

  if (soundVolumeEl) {
    soundVolumeEl.addEventListener("input", () => {
      const next = Number(soundVolumeEl.value);
      soundVolume = clamp01(next / 100);
      saveSoundSettings();
      updateSoundUi();
    });
    soundVolumeEl.addEventListener("change", async () => {
      await unlockAudioContext();
      playUiClick(true);
    });
  }
}

function hasChessJs() {
  return !!getChessJsConstructor();
}

function getChessJsConstructor() {
  if (typeof window === "undefined") return null;
  // chess.js may expose a global `Chess` constructor (cdnjs UMD) OR a namespace `{ Chess }`.
  if (typeof window.Chess === "function") return window.Chess;
  if (window.Chess && typeof window.Chess.Chess === "function") return window.Chess.Chess;
  return null;
}

function loadFenIntoChessJs(game, fen) {
  if (!game || !fen) return false;
  try {
    const ok = game.load(fen);
    return ok === true || ok === undefined;
  } catch (_) {
    // chess.js versions may accept an options object.
    try {
      const ok = game.load(fen, { skipValidation: true });
      return ok === true || ok === undefined;
    } catch (_) {
      return false;
    }
  }
}

function ensureChessJs() {
  if (chessjs) return chessjs;
  const ChessCtor = getChessJsConstructor();
  if (!ChessCtor) return null;
  chessjs = new ChessCtor();
  return chessjs;
}

function syncChessJsToFen(fen) {
  const game = ensureChessJs();
  if (!game) return false;
  return loadFenIntoChessJs(game, fen);
}

function computeSanFromFenMove(fenBefore, { fromSquare, toSquare, promotion }) {
  const ChessCtor = getChessJsConstructor();
  if (!ChessCtor) return null;

  const game = new ChessCtor();
  try {
    if (fenBefore && !loadFenIntoChessJs(game, fenBefore)) return null;

    const moveObj = { from: fromSquare, to: toSquare };
    if (promotion) moveObj.promotion = promotion;
    const moved = game.move(moveObj);
    if (!moved) return null;
    if (typeof moved === "string") return moved;
    return moved.san || null;
  } catch (_) {
    return null;
  }
}

function cancelComputerActivity() {
  if (aiTimer) {
    clearTimeout(aiTimer);
    aiTimer = null;
  }
  pendingFallbackMove = null;
  awaitingBestMove = false;
  aiThinking = false;
  if (stockfish) postStockfish("stop");
}

function resetTimelineFromCurrentPosition() {
  timelineMoves = [];
  timelineFens = [boardToFen()];
  timelineCursor = 0;
  renderMoveHistory();
  updateMoveHistoryControls();
  syncChessJsToFen(timelineFens[0]);
}

function truncateTimelineAtCursor() {
  if (timelineCursor >= timelineMoves.length) return;
  timelineMoves = timelineMoves.slice(0, timelineCursor);
  timelineFens = timelineFens.slice(0, timelineCursor + 1);
}

function fallbackNotation(fromSquare, toSquare, promotion) {
  return promotion ? `${fromSquare}${toSquare}=${promotion}` : `${fromSquare}${toSquare}`;
}

function pushTimelineMove({ fromSquare, toSquare, promotion, san }) {
  truncateTimelineAtCursor();
  const afterFen = boardToFen();
  timelineMoves.push({
    from: fromSquare,
    to: toSquare,
    promotion: promotion || null,
    san: san || fallbackNotation(fromSquare, toSquare, promotion)
  });
  timelineFens.push(afterFen);
  timelineCursor = timelineMoves.length;
  renderMoveHistory();
  updateMoveHistoryControls();
  syncChessJsToFen(afterFen);
}

function renderMoveHistory() {
  if (!moveHistoryEl) return;

  moveHistoryEl.innerHTML = "";
  if (!timelineMoves.length) return;

  const looksLikeCoordinate = (text) =>
    typeof text === "string" && /^[a-h][1-8][a-h][1-8](=[qrbn])?$/i.test(text.trim());

  const fragment = document.createDocumentFragment();
  const rowCount = Math.ceil(timelineMoves.length / 2);

  for (let i = 0; i < rowCount; i++) {
    const row = document.createElement("div");
    row.className = "move-row";

    const num = document.createElement("div");
    num.className = "move-num";
    num.textContent = String(i + 1) + ".";
    row.appendChild(num);

    const whiteIndex = i * 2;
    const blackIndex = whiteIndex + 1;

    const whiteMove = timelineMoves[whiteIndex] || null;
    const whiteBtn = document.createElement("button");
    whiteBtn.type = "button";
    whiteBtn.className = "move-btn";
    if (!whiteMove) {
      whiteBtn.disabled = true;
      whiteBtn.textContent = "";
    } else {
      if (!whiteMove.san || looksLikeCoordinate(whiteMove.san)) {
        const fenBefore = timelineFens[whiteIndex] || null;
        const fixed = computeSanFromFenMove(fenBefore, {
          fromSquare: whiteMove.from,
          toSquare: whiteMove.to,
          promotion: whiteMove.promotion
        });
        if (fixed) whiteMove.san = fixed;
      }
      whiteBtn.textContent = whiteMove.san || fallbackNotation(whiteMove.from, whiteMove.to, whiteMove.promotion);
      whiteBtn.dataset.ply = String(whiteIndex + 1);
      if (timelineCursor === whiteIndex + 1) whiteBtn.classList.add("active");
    }
    row.appendChild(whiteBtn);

    const blackMove = timelineMoves[blackIndex] || null;
    const blackBtn = document.createElement("button");
    blackBtn.type = "button";
    blackBtn.className = "move-btn";
    if (!blackMove) {
      blackBtn.disabled = true;
      blackBtn.textContent = "";
    } else {
      if (!blackMove.san || looksLikeCoordinate(blackMove.san)) {
        const fenBefore = timelineFens[blackIndex] || null;
        const fixed = computeSanFromFenMove(fenBefore, {
          fromSquare: blackMove.from,
          toSquare: blackMove.to,
          promotion: blackMove.promotion
        });
        if (fixed) blackMove.san = fixed;
      }
      blackBtn.textContent = blackMove.san || fallbackNotation(blackMove.from, blackMove.to, blackMove.promotion);
      blackBtn.dataset.ply = String(blackIndex + 1);
      if (timelineCursor === blackIndex + 1) blackBtn.classList.add("active");
    }
    row.appendChild(blackBtn);

    fragment.appendChild(row);
  }

  moveHistoryEl.appendChild(fragment);

  const active = moveHistoryEl.querySelector(".move-btn.active");
  if (active) {
    const container = moveHistoryEl;
    const top = active.offsetTop - MOVE_HISTORY_SCROLL_PADDING_PX;
    const bottom = top + active.offsetHeight + MOVE_HISTORY_SCROLL_PADDING_PX;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;
    if (top < viewTop) container.scrollTop = Math.max(0, top);
    else if (bottom > viewBottom) container.scrollTop = Math.max(0, bottom - container.clientHeight);
  }
}

function updateMoveHistoryControls() {
  if (undoMoveBtn) undoMoveBtn.disabled = timelineCursor <= 0;
  if (redoMoveBtn) redoMoveBtn.disabled = timelineCursor >= timelineMoves.length;
  if (downloadPgnBtn) downloadPgnBtn.disabled = !hasChessJs();
  updatePlayerColorButton();
}

function loadPositionFromFen(fen) {
  const parts = String(fen || "").trim().split(/\s+/);
  if (parts.length < 4) return false;

  const placement = parts[0];
  const side = parts[1];
  const castle = parts[2];
  const ep = parts[3];
  const half = parts[4];
  const full = parts[5];

  const rows = placement.split("/");
  if (rows.length !== 8) return false;

  const nextBoard = Array.from({ length: 8 }, () => Array(8).fill(null));
  for (let r = 0; r < 8; r++) {
    let c = 0;
    for (const ch of rows[r]) {
      if (c > 7) return false;
      if (ch >= "1" && ch <= "8") {
        c += Number(ch);
        continue;
      }
      const isUpper = ch === ch.toUpperCase();
      const color = isUpper ? "w" : "b";
      const type = ch.toLowerCase();
      if (!"prnbqk".includes(type)) return false;
      nextBoard[r][c] = `${color}${type}`;
      c += 1;
    }
    if (c !== 8) return false;
  }

  board = nextBoard;
  turn = side === "b" ? "b" : "w";
  castling = {
    wK: castle.includes("K"),
    wQ: castle.includes("Q"),
    bK: castle.includes("k"),
    bQ: castle.includes("q")
  };
  enPassant = ep && ep !== "-" ? fromAlgebraic(ep) : null;
  halfmoveClock = Number.isFinite(Number(half)) ? Number(half) : 0;
  fullmoveNumber = Number.isFinite(Number(full)) ? Number(full) : 1;

  selected = null;
  legalMoves = [];
  draggedFrom = null;
  lastMove = null;
  gameOver = false;

  return true;
}

function refreshGameStatusAndMaybeThink() {
  const check = isInCheck(board, turn);
  const replies = allLegalMoves(board, turn);

  if (replies.length === 0) {
    if (check) {
      const winner = enemyOf(turn);
      endGameWithResult(`Checkmate. ${colorLabel(winner)} wins.`, {
        reason: "checkmate",
        winner,
        showModal: false,
        // Avoid confetti when navigating the timeline or restoring positions.
        celebrate: false
      });
    } else {
      endGameWithResult("Stalemate.", {
        reason: "stalemate",
        winner: null,
        showModal: false,
        celebrate: false
      });
    }
  } else {
    gameOver = false;
    if (isComputerTurn()) setStatus("Computer is thinking...");
    else setStatus(check ? "Check." : "Select a piece to move.");
    render();
  }
  renderMoveHistory();
  updateMoveHistoryControls();
  if (timelineCursor === timelineMoves.length) scheduleComputerMove();
}

function jumpToTimelinePly(ply) {
  const nextCursor = Math.max(0, Math.min(timelineMoves.length, Number(ply)));
  if (!Number.isFinite(nextCursor)) return;
  if (nextCursor === timelineCursor) return;

  cancelComputerActivity();

  const fen = timelineFens[nextCursor];
  if (!fen) return;
  const loaded = loadPositionFromFen(fen);
  if (!loaded) return;

  timelineCursor = nextCursor;
  if (timelineCursor > 0) {
    const last = timelineMoves[timelineCursor - 1];
    const fromLoc = fromAlgebraic(last.from);
    const toLoc = fromAlgebraic(last.to);
    lastMove = fromLoc && toLoc ? { from: fromLoc, to: toLoc } : null;
  } else {
    lastMove = null;
  }

  syncChessJsToFen(fen);
  refreshGameStatusAndMaybeThink();
}

function buildPgnForCurrentPosition() {
  const ChessCtor = getChessJsConstructor();
  if (!ChessCtor) return "";
  const game = new ChessCtor();
  for (let i = 0; i < timelineCursor; i++) {
    const mv = timelineMoves[i];
    const moveObj = { from: mv.from, to: mv.to };
    if (mv.promotion) moveObj.promotion = mv.promotion;
    const ok = game.move(moveObj);
    if (!ok) break;
  }
  return game.pgn({ newline_char: "\n" });
}

function downloadPgn() {
  const pgn = buildPgnForCurrentPosition();
  const text = pgn || "";
  const blob = new Blob([text], { type: "application/x-chess-pgn;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "game.pgn";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

function initMoveHistoryUi() {
  if (moveHistoryEl) {
    moveHistoryEl.addEventListener("click", (event) => {
      const btn = event.target?.closest?.(".move-btn");
      if (!btn || btn.disabled) return;
      const ply = Number(btn.dataset.ply);
      if (!Number.isFinite(ply)) return;
      unlockAudioContext();
      playUiClick();
      jumpToTimelinePly(ply);
    });
  }

  if (undoMoveBtn) {
    undoMoveBtn.addEventListener("click", () => {
      unlockAudioContext();
      playUiClick();
      jumpToTimelinePly(timelineCursor - 1);
    });
  }

  if (redoMoveBtn) {
    redoMoveBtn.addEventListener("click", () => {
      unlockAudioContext();
      playUiClick();
      jumpToTimelinePly(timelineCursor + 1);
    });
  }

  if (downloadPgnBtn) {
    downloadPgnBtn.addEventListener("click", () => {
      unlockAudioContext();
      playUiClick();
      downloadPgn();
    });
  }
}

const STOCKFISH_SOURCES = [
  "https://cdn.jsdelivr.net/npm/stockfish@16.0.0/src/stockfish-nnue-16-single.js",
  "https://unpkg.com/stockfish@16.0.0/src/stockfish-nnue-16-single.js"
];
const STOCKFISH_VERIFY_TIMEOUT_MS = 6000;

let board = [];
let turn = "w";
let selected = null;
let legalMoves = [];
let orientation = "w";
let castling = { wK: true, wQ: true, bK: true, bQ: true };
let enPassant = null;
let gameOver = false;
let lastMove = null;
let draggedFrom = null;
// While the start modal is open we pause the engine + block interaction.
let startModalOpen = false;
let resultModalOpen = false;
let drawModalOpen = false;
let pendingDrawOfferFrom = null;
let vsComputer = true;
let computerColor = "b";
let aiThinking = false;
let aiTimer = null;
let halfmoveClock = 0;
let fullmoveNumber = 1;
let stockfish = null;
let stockfishReady = false;
let stockfishFailed = false;
let stockfishLoading = false;
let awaitingBestMove = false;
let pendingFallbackMove = null;
let computerElo = Number(computerRatingEl?.value || 2800);
let stockfishRetryAfterMs = 0;
const AI_THINK_START_DELAY_MS = 110;
const AI_MOVE_COMMIT_DELAY_MS = 180;

function initialBoard() {
  return [
    ["br", "bn", "bb", "bq", "bk", "bb", "bn", "br"],
    ["bp", "bp", "bp", "bp", "bp", "bp", "bp", "bp"],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ["wp", "wp", "wp", "wp", "wp", "wp", "wp", "wp"],
    ["wr", "wn", "wb", "wq", "wk", "wb", "wn", "wr"]
  ];
}

function updateRatingLabel() {
  if (ratingValueEl) ratingValueEl.textContent = String(computerElo);
}

function postStockfish(command) {
  if (!stockfish) return;
  stockfish.postMessage(command);
}

function applyStockfishOptions() {
  if (!stockfishReady) return;
  const threads = Math.max(1, Math.min(2, Number(navigator.hardwareConcurrency || 1)));
  postStockfish(`setoption name Threads value ${threads}`);
  postStockfish("setoption name Hash value 128");
  const unlimited = computerElo >= 2800;
  postStockfish(`setoption name UCI_LimitStrength value ${unlimited ? "false" : "true"}`);
  if (!unlimited) {
    postStockfish(`setoption name UCI_Elo value ${computerElo}`);
  }
  const skillLevel = Math.max(0, Math.min(20, Math.round((computerElo - 1000) / 70)));
  postStockfish(`setoption name Skill Level value ${skillLevel}`);
}

function destroyStockfishWorker(worker) {
  if (!worker) return;
  try {
    worker.terminate();
  } catch (_) {}
  const blobUrl = worker.__blobUrl || null;
  if (blobUrl) {
    try {
      URL.revokeObjectURL(blobUrl);
    } catch (_) {}
  }
}

async function createStockfishWorkerFromSource(url) {
  const response = await fetch(url, { cache: "default" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const source = await response.text();
  const blobUrl = URL.createObjectURL(new Blob([source], { type: "application/javascript" }));
  try {
    const worker = new Worker(blobUrl);
    worker.__blobUrl = blobUrl;
    return worker;
  } catch (error) {
    URL.revokeObjectURL(blobUrl);
    throw error;
  }
}

function verifyStockfishWorker(worker, timeoutMs = STOCKFISH_VERIFY_TIMEOUT_MS) {
  return new Promise((resolve) => {
    let settled = false;
    const done = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.removeEventListener("message", onMessage);
      worker.removeEventListener("error", onError);
      resolve(ok);
    };
    const onMessage = (event) => {
      const line = String(event.data || "").trim();
      if (line === "uciok") done(true);
    };
    const onError = () => done(false);
    const timer = setTimeout(() => done(false), timeoutMs);

    worker.addEventListener("message", onMessage);
    worker.addEventListener("error", onError);
    try {
      worker.postMessage("uci");
    } catch (_) {
      done(false);
    }
  });
}

async function buildStockfishWorker() {
  for (const url of STOCKFISH_SOURCES) {
    let worker = null;
    try {
      worker = await createStockfishWorkerFromSource(url);
      const verified = await verifyStockfishWorker(worker);
      if (verified) return worker;
    } catch (_) {
      // Try next source.
    }
    destroyStockfishWorker(worker);
  }
  return null;
}

async function initStockfish() {
  stockfishLoading = true;
  stockfishReady = false;
  stockfishFailed = false;
  awaitingBestMove = false;
  destroyStockfishWorker(stockfish);
  stockfish = null;

  const worker = await buildStockfishWorker();
  stockfishLoading = false;
  if (!worker) {
    stockfishReady = false;
    stockfishFailed = true;
    stockfishRetryAfterMs = Date.now() + 10000;
    if (isComputerTurn()) setStatus("Stockfish failed to load.");
    return;
  }
  stockfish = worker;

  try {
    stockfish.onerror = () => {
      stockfishReady = false;
      stockfishFailed = true;
      stockfishRetryAfterMs = Date.now() + 10000;
      stockfishLoading = false;
      awaitingBestMove = false;
      aiThinking = false;
      if (isComputerTurn()) {
        setStatus("Stockfish failed to load.");
      }
    };

    stockfish.onmessage = (event) => {
      const line = String(event.data || "").trim();
      if (!line) return;

      if (line === "uciok") {
        postStockfish("isready");
        return;
      }
      if (line === "readyok") {
        stockfishReady = true;
        applyStockfishOptions();
        if (isComputerTurn() && !aiThinking) scheduleComputerMove();
        return;
      }
      if (!line.startsWith("bestmove ")) return;
      if (!awaitingBestMove) return;

      const moveText = line.split(/\s+/)[1];
      awaitingBestMove = false;
      if (!isComputerTurn() || !moveText || moveText === "(none)") {
        aiThinking = false;
        return;
      }
      const parsed = parseUciMove(moveText);
      if (!parsed) {
        aiThinking = false;
        makeFallbackComputerMove();
        return;
      }
      const choices = legalMovesFor(board, parsed.from.r, parsed.from.c);
      const chosen = choices.find(mv => mv.r === parsed.to.r && mv.c === parsed.to.c) || null;
      aiThinking = false;
      if (chosen) {
        movePiece(parsed.from, chosen);
      } else {
        makeFallbackComputerMove();
      }
    };

    postStockfish("uci");
  } catch (_) {
    destroyStockfishWorker(stockfish);
    stockfish = null;
    stockfishReady = false;
    stockfishFailed = true;
    stockfishRetryAfterMs = Date.now() + 10000;
    stockfishLoading = false;
  }
}

function resetGame() {
  if (aiTimer) {
    clearTimeout(aiTimer);
    aiTimer = null;
  }
  board = initialBoard();
  turn = "w";
  selected = null;
  legalMoves = [];
  castling = { wK: true, wQ: true, bK: true, bQ: true };
  enPassant = null;
  gameOver = false;
  clearGameOverMeta();
  lastMove = null;
  draggedFrom = null;
  aiThinking = false;
  awaitingBestMove = false;
  pendingFallbackMove = null;
  halfmoveClock = 0;
  fullmoveNumber = 1;
  updateVsComputerButton();
  updateRatingLabel();
  if (stockfish) {
    postStockfish("stop");
    postStockfish("ucinewgame");
    postStockfish("isready");
  }
  if (vsComputer && stockfishFailed) {
    setStatus("Stockfish failed to load.");
  } else if (isComputerTurn()) {
    setStatus("Computer is thinking...");
  } else {
    setStatus("Select a piece to move.");
  }
  restartAnimation(boardEl, "board-pop");
  render();
  resetTimelineFromCurrentPosition();
  updatePlayerColorButton();
  scheduleComputerMove();
}

/**
 * Public API expected by the start-game modal.
 * - `mode`: "computer" or "human"
 * - `rating`: number (only used for "computer" mode)
 *
 * Important: This function does not implement rating logic. It only wires the
 * selected rating into the existing engine controls/state and resets the game.
 */
function initializeGame(mode, rating) {
  const normalizedMode = mode === "computer" ? "computer" : "human";
  vsComputer = normalizedMode === "computer";

  if (vsComputer) {
    const nextRating = Number(rating);
    if (Number.isFinite(nextRating)) {
      // Modal slider uses step=100; clamp defensively anyway.
      const clamped = Math.max(1200, Math.min(2800, nextRating));
      computerElo = Math.round(clamped / 100) * 100;
    }

    if (computerRatingEl) {
      computerRatingEl.value = String(computerElo);
    }

    updateRatingLabel();
    applyStockfishOptions();
  }

  updateVsComputerButton();
  updatePlayerColorButton();
  resetGame();
}

// Expose for external callers (modal + any future integrations).
window.initializeGame = initializeGame;

function getSelectedStartMode() {
  if (startModeComputerEl?.checked) return "computer";
  if (startModeHumanEl?.checked) return "human";
  return null;
}

function getSelectedStartColor() {
  if (startColorBlackEl?.checked) return "b";
  return "w";
}

function setStartModalError(message) {
  if (!startModalErrorEl) return;
  startModalErrorEl.textContent = message;
  startModalErrorEl.hidden = !message;
}

function syncModalInteractivityState() {
  const anyOpen = Boolean(startModalOpen || resultModalOpen || drawModalOpen);
  document.body.classList.toggle("modal-open", anyOpen);

  // Prevent background interaction while any modal is open.
  if (!appMainEl) return;
  if (anyOpen) {
    appMainEl.setAttribute("aria-hidden", "true");
    appMainEl.setAttribute("inert", "");
  } else {
    appMainEl.removeAttribute("aria-hidden");
    appMainEl.removeAttribute("inert");
  }
}

function setStartModalVisibility(visible) {
  startModalOpen = Boolean(visible);
  if (startModalEl) startModalEl.hidden = !visible;
  syncModalInteractivityState();
  syncGameActionButtons();
}

function setResultModalVisibility(visible) {
  resultModalOpen = Boolean(visible);
  if (resultModalEl) resultModalEl.hidden = !visible;
  syncModalInteractivityState();
}

function setDrawModalVisibility(visible) {
  drawModalOpen = Boolean(visible);
  if (drawModalEl) drawModalEl.hidden = !visible;
  syncModalInteractivityState();
}

function pauseEngineForModal() {
  if (aiTimer) {
    clearTimeout(aiTimer);
    aiTimer = null;
  }
  pendingFallbackMove = null;
  awaitingBestMove = false;
  aiThinking = false;
  if (stockfish) postStockfish("stop");
}

function syncStartModalRatingUi() {
  if (!startRatingSectionEl) return;
  const show = Boolean(startModeComputerEl?.checked);
  startRatingSectionEl.hidden = !show;
}

function syncStartModalRatingValue() {
  if (!startRatingEl || !startRatingValueEl) return;
  startRatingValueEl.textContent = String(startRatingEl.value);
}

function syncStartModalUiFromCurrentState() {
  // Mode defaults to current state.
  if (startModeComputerEl && startModeHumanEl) {
    startModeComputerEl.checked = Boolean(vsComputer);
    startModeHumanEl.checked = !vsComputer;
  }

  // Rating defaults to current engine rating (rounded to modal step=100).
  if (startRatingEl) {
    const initial = Math.max(1200, Math.min(2800, Math.round(computerElo / 100) * 100));
    startRatingEl.value = String(initial);
  }

  // Color defaults to current orientation / player color.
  const current = orientation === "b" ? "b" : "w";
  if (startColorWhiteEl && startColorBlackEl) {
    startColorWhiteEl.checked = current === "w";
    startColorBlackEl.checked = current === "b";
  }

  syncStartModalRatingValue();
  syncStartModalRatingUi();
  setStartModalError("");
}

function initStartGameModal() {
  if (!startModalEl || !startGameFormEl) return;

  syncStartModalUiFromCurrentState();

  // Keep the rating section and the displayed value in sync.
  startModeComputerEl?.addEventListener("change", () => {
    syncStartModalRatingUi();
    setStartModalError("");
  });
  startModeHumanEl?.addEventListener("change", () => {
    syncStartModalRatingUi();
    setStartModalError("");
  });
  startRatingEl?.addEventListener("input", syncStartModalRatingValue);

  // Handle start button.
  startGameFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const mode = getSelectedStartMode();
    if (!mode) {
      setStartModalError("Please choose a game mode to continue.");
      return;
    }

    // Apply chosen color/orientation before starting.
    setPlayerColor(getSelectedStartColor());

    // Always pass a numeric rating; `initializeGame` ignores it for human mode.
    const rating = Number(startRatingEl?.value || 2800);
    setStartModalVisibility(false);
    initializeGame(mode, rating);
  });

  // Show modal on page load.
  setStartModalVisibility(true);
  pauseEngineForModal();
  setTimeout(() => (startModeComputerEl || startModeHumanEl)?.focus?.(), 0);
}

function playerColor() {
  return enemyOf(computerColor);
}

function updatePlayerColorButton() {
  if (!toggleColorBtn) return;
  const label = playerColor() === "w" ? "White" : "Black";
  toggleColorBtn.textContent = `Play as: ${label}`;
  toggleColorBtn.disabled = !vsComputer || timelineMoves.length > 0;
}

function setPlayerColor(color) {
  const normalized = color === "b" ? "b" : "w";
  computerColor = enemyOf(normalized);
  orientation = normalized;
  updatePlayerColorButton();
  try {
    localStorage.setItem(PLAYER_COLOR_KEY, normalized);
  } catch (_) {}
}

function initPlayerColor() {
  let saved = null;
  try {
    saved = localStorage.getItem(PLAYER_COLOR_KEY);
  } catch (_) {}
  setPlayerColor(saved === "b" ? "b" : "w");
}

function cloneBoard(src) {
  return src.map(row => row.slice());
}

function inBounds(r, c) {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function colorOf(piece) {
  return piece ? piece[0] : null;
}

function enemyOf(color) {
  return color === "w" ? "b" : "w";
}

function toAlgebraic(r, c) {
  return `${String.fromCharCode(97 + c)}${8 - r}`;
}

function fromAlgebraic(square) {
  if (!square || square.length !== 2) return null;
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]);
  if (!Number.isInteger(rank)) return null;
  const r = 8 - rank;
  const c = file;
  if (!inBounds(r, c)) return null;
  return { r, c };
}

function parseUciMove(uciMove) {
  if (!uciMove || uciMove.length < 4) return null;
  const from = fromAlgebraic(uciMove.slice(0, 2));
  const to = fromAlgebraic(uciMove.slice(2, 4));
  if (!from || !to) return null;
  return { from, to, promotion: uciMove[4] || null };
}

function fenPiece(piece) {
  if (!piece) return "";
  const type = piece[1];
  return piece[0] === "w" ? type.toUpperCase() : type;
}

function boardToFen() {
  const rows = [];
  for (let r = 0; r < 8; r++) {
    let empty = 0;
    let row = "";
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece) {
        empty++;
      } else {
        if (empty) {
          row += String(empty);
          empty = 0;
        }
        row += fenPiece(piece);
      }
    }
    if (empty) row += String(empty);
    rows.push(row);
  }

  let castle = "";
  if (castling.wK) castle += "K";
  if (castling.wQ) castle += "Q";
  if (castling.bK) castle += "k";
  if (castling.bQ) castle += "q";
  if (!castle) castle = "-";

  const ep = enPassant ? toAlgebraic(enPassant.r, enPassant.c) : "-";
  return `${rows.join("/")} ${turn} ${castle} ${ep} ${halfmoveClock} ${fullmoveNumber}`;
}

function findKing(src, color) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (src[r][c] === `${color}k`) return { r, c };
    }
  }
  return null;
}

function attacksSquare(src, fromR, fromC, toR, toC) {
  const piece = src[fromR][fromC];
  if (!piece) return false;
  const color = piece[0];
  const type = piece[1];
  const dr = toR - fromR;
  const dc = toC - fromC;

  if (type === "p") {
    const dir = color === "w" ? -1 : 1;
    return dr === dir && Math.abs(dc) === 1;
  }

  if (type === "n") {
    return (Math.abs(dr) === 2 && Math.abs(dc) === 1) || (Math.abs(dr) === 1 && Math.abs(dc) === 2);
  }

  if (type === "k") {
    return Math.max(Math.abs(dr), Math.abs(dc)) === 1;
  }

  const isDiag = Math.abs(dr) === Math.abs(dc);
  const isStraight = dr === 0 || dc === 0;
  if (type === "b" && !isDiag) return false;
  if (type === "r" && !isStraight) return false;
  if (type === "q" && !(isDiag || isStraight)) return false;

  const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
  const stepC = dc === 0 ? 0 : dc / Math.abs(dc);
  let r = fromR + stepR;
  let c = fromC + stepC;
  while (r !== toR || c !== toC) {
    if (src[r][c]) return false;
    r += stepR;
    c += stepC;
  }
  return true;
}

function isInCheck(src, color) {
  const king = findKing(src, color);
  if (!king) return false;
  const enemy = enemyOf(color);
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (src[r][c] && src[r][c][0] === enemy) {
        if (attacksSquare(src, r, c, king.r, king.c)) return true;
      }
    }
  }
  return false;
}

function pushRayMoves(src, r, c, dirs, moves) {
  const color = src[r][c][0];
  for (const [dr, dc] of dirs) {
    let nr = r + dr;
    let nc = c + dc;
    while (inBounds(nr, nc)) {
      const target = src[nr][nc];
      if (!target) {
        moves.push({ r: nr, c: nc });
      } else {
        if (target[0] !== color) moves.push({ r: nr, c: nc, capture: true });
        break;
      }
      nr += dr;
      nc += dc;
    }
  }
}

function pseudoMoves(src, r, c) {
  const piece = src[r][c];
  if (!piece) return [];
  const color = piece[0];
  const type = piece[1];
  const moves = [];

  if (type === "p") {
    const dir = color === "w" ? -1 : 1;
    const startRow = color === "w" ? 6 : 1;
    const oneStep = r + dir;

    if (inBounds(oneStep, c) && !src[oneStep][c]) {
      moves.push({ r: oneStep, c, pawnPush: true });
      const twoStep = r + 2 * dir;
      if (r === startRow && !src[twoStep][c]) {
        moves.push({ r: twoStep, c, doublePawn: true, pawnPush: true });
      }
    }

    for (const dc of [-1, 1]) {
      const nr = r + dir;
      const nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      const target = src[nr][nc];
      if (target && target[0] !== color) {
        moves.push({ r: nr, c: nc, capture: true });
      }
      if (!target && enPassant && enPassant.r === nr && enPassant.c === nc) {
        moves.push({ r: nr, c: nc, enPassant: true, capture: true });
      }
    }
  }

  if (type === "n") {
    const jumps = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    for (const [dr, dc] of jumps) {
      const nr = r + dr;
      const nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      const target = src[nr][nc];
      if (!target || target[0] !== color) moves.push({ r: nr, c: nc, capture: !!target });
    }
  }

  if (type === "b") pushRayMoves(src, r, c, [[-1, -1], [-1, 1], [1, -1], [1, 1]], moves);
  if (type === "r") pushRayMoves(src, r, c, [[-1, 0], [1, 0], [0, -1], [0, 1]], moves);
  if (type === "q") pushRayMoves(src, r, c, [[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]], moves);

  if (type === "k") {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (!inBounds(nr, nc)) continue;
        const target = src[nr][nc];
        if (!target || target[0] !== color) moves.push({ r: nr, c: nc, capture: !!target });
      }
    }

    const homeRow = color === "w" ? 7 : 0;
    const inCheck = isInCheck(src, color);
    if (!inCheck && r === homeRow && c === 4) {
      const canK = color === "w" ? castling.wK : castling.bK;
      const canQ = color === "w" ? castling.wQ : castling.bQ;

      if (canK && !src[homeRow][5] && !src[homeRow][6]) {
        if (!wouldSquareBeAttacked(src, color, homeRow, 5) && !wouldSquareBeAttacked(src, color, homeRow, 6)) {
          moves.push({ r: homeRow, c: 6, castle: "kingside" });
        }
      }

      if (canQ && !src[homeRow][3] && !src[homeRow][2] && !src[homeRow][1]) {
        if (!wouldSquareBeAttacked(src, color, homeRow, 3) && !wouldSquareBeAttacked(src, color, homeRow, 2)) {
          moves.push({ r: homeRow, c: 2, castle: "queenside" });
        }
      }
    }
  }

  return moves;
}

function wouldSquareBeAttacked(src, color, r, c) {
  const enemy = enemyOf(color);
  for (let rr = 0; rr < 8; rr++) {
    for (let cc = 0; cc < 8; cc++) {
      const p = src[rr][cc];
      if (p && p[0] === enemy && attacksSquare(src, rr, cc, r, c)) return true;
    }
  }
  return false;
}

function simulateMove(src, from, move) {
  const next = cloneBoard(src);
  const piece = next[from.r][from.c];
  next[from.r][from.c] = null;

  if (move.enPassant) {
    const dir = piece[0] === "w" ? 1 : -1;
    next[move.r + dir][move.c] = null;
  }

  next[move.r][move.c] = piece;

  if (move.castle) {
    const row = piece[0] === "w" ? 7 : 0;
    if (move.castle === "kingside") {
      next[row][5] = next[row][7];
      next[row][7] = null;
    } else {
      next[row][3] = next[row][0];
      next[row][0] = null;
    }
  }

  if (piece[1] === "p" && (move.r === 0 || move.r === 7)) {
    next[move.r][move.c] = `${piece[0]}q`;
  }

  return next;
}

function legalMovesFor(src, r, c) {
  const piece = src[r][c];
  if (!piece || piece[0] !== turn) return [];
  return pseudoMoves(src, r, c).filter(mv => {
    const after = simulateMove(src, { r, c }, mv);
    return !isInCheck(after, piece[0]);
  });
}

function allLegalMoves(src, color) {
  const all = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (src[r][c] && src[r][c][0] === color) {
        const wasTurn = turn;
        turn = color;
        const moves = legalMovesFor(src, r, c);
        turn = wasTurn;
        for (const mv of moves) all.push({ from: { r, c }, to: mv });
      }
    }
  }
  return all;
}

function movePiece(from, move) {
  const piece = board[from.r][from.c];
  const target = board[move.r][move.c];
  const wasBlackMove = turn === "b";
  const isCapture = !!target || !!move.enPassant;
  const isPromotion = piece[1] === "p" && (move.r === 0 || move.r === 7);

  // --- Move history / SAN recording (via chess.js) ---
  // We record SAN + enable undo/redo by keeping a timeline of moves and FENs.
  const fromSquare = toAlgebraic(from.r, from.c);
  const toSquare = toAlgebraic(move.r, move.c);
  const promotion = isPromotion ? "q" : null;
  truncateTimelineAtCursor();
  const fenBefore = timelineFens[timelineCursor] || boardToFen();
  const san = computeSanFromFenMove(fenBefore, { fromSquare, toSquare, promotion });

  if (piece === "wk") {
    castling.wK = false;
    castling.wQ = false;
  }
  if (piece === "bk") {
    castling.bK = false;
    castling.bQ = false;
  }
  if (piece === "wr" && from.r === 7 && from.c === 0) castling.wQ = false;
  if (piece === "wr" && from.r === 7 && from.c === 7) castling.wK = false;
  if (piece === "br" && from.r === 0 && from.c === 0) castling.bQ = false;
  if (piece === "br" && from.r === 0 && from.c === 7) castling.bK = false;

  if (target === "wr" && move.r === 7 && move.c === 0) castling.wQ = false;
  if (target === "wr" && move.r === 7 && move.c === 7) castling.wK = false;
  if (target === "br" && move.r === 0 && move.c === 0) castling.bQ = false;
  if (target === "br" && move.r === 0 && move.c === 7) castling.bK = false;

  board = simulateMove(board, from, move);
  lastMove = { from: { r: from.r, c: from.c }, to: { r: move.r, c: move.c } };

  if (piece[1] === "p" && move.doublePawn) {
    const dir = piece[0] === "w" ? -1 : 1;
    enPassant = { r: from.r + dir, c: from.c };
  } else {
    enPassant = null;
  }

  if (piece[1] === "p" || isCapture) {
    halfmoveClock = 0;
  } else {
    halfmoveClock += 1;
  }
  if (wasBlackMove) fullmoveNumber += 1;

  turn = enemyOf(turn);
  selected = null;
  legalMoves = [];

  const check = isInCheck(board, turn);
  const replies = allLegalMoves(board, turn);
  const checkmate = replies.length === 0 && check;
  const stalemate = replies.length === 0 && !check;

  let endState = null;
  if (replies.length === 0) {
    if (checkmate) {
      const winner = enemyOf(turn);
      endState = {
        message: `Checkmate. ${colorLabel(winner)} wins.`,
        reason: "checkmate",
        winner
      };
    } else {
      endState = {
        message: "Stalemate.",
        reason: "stalemate",
        winner: null
      };
    }
  } else {
    gameOver = false;
    if (isComputerTurn()) {
      setStatus("Computer is thinking...");
    } else {
      setStatus(check ? "Check." : "Select a piece to move.");
    }
  }

  pushTimelineMove({ fromSquare, toSquare, promotion, san });
  playMoveSound({ capture: isCapture, check, checkmate, stalemate, promotion: isPromotion, castle: !!move.castle });
  if (endState) {
    endGameWithResult(endState.message, {
      reason: endState.reason,
      winner: endState.winner,
      showModal: false,
      celebrate: true
    });
  } else {
    render();
  }
  playMoveAnimation(lastMove, { capture: isCapture, check });
  scheduleComputerMove();
}

function setStatus(text) {
  statusEl.textContent = text;
  restartAnimation(statusEl, "status-pop");
}

function colorLabel(color) {
  return color === "b" ? "Black" : "White";
}

function syncGameActionButtons() {
  if (resignBtn) resignBtn.disabled = Boolean(startModalOpen || gameOver);
  if (offerDrawBtn) {
    offerDrawBtn.hidden = Boolean(vsComputer);
    offerDrawBtn.disabled = Boolean(startModalOpen || gameOver || vsComputer);
  }
}

function showResultModal(message, title = "Game Over") {
  if (resultModalTitleEl) resultModalTitleEl.textContent = title;
  if (resultModalMessageEl) resultModalMessageEl.textContent = message;
  setResultModalVisibility(true);
  setTimeout(() => (resultNewGameBtn || resultCloseBtn)?.focus?.(), 0);
}

function endGameWithResult(message, options = {}) {
  const opts = options && typeof options === "object" ? options : {};
  const reason = opts.reason || null;
  const winner = opts.winner || null;
  const showModal = opts.showModal !== false;
  const title = opts.title || "Game Over";
  const celebrate = opts.celebrate !== false;

  setDrawModalVisibility(false);
  pendingDrawOfferFrom = null;
  cancelComputerActivity();
  gameOver = true;
  selected = null;
  legalMoves = [];
  draggedFrom = null;
  setGameOverMeta(reason, winner);
  setStatus(message);
  render();
  syncGameActionButtons();
  if (showModal) showResultModal(message, title);
  if (celebrate) queueWinCelebrationIfNeeded();
}

function resignGameNow() {
  if (gameOver) return;
  // Resign applies to the side to move (works for local and for "resign as computer" if pressed on its turn).
  const resigning = turn;
  const winner = enemyOf(resigning);

  if (vsComputer && winner === computerColor) {
    endGameWithResult("Computer Wins by Resignation", {
      reason: "resignation",
      winner,
      showModal: true,
      celebrate: true
    });
    return;
  }

  endGameWithResult(`${colorLabel(winner)} Wins by Resignation`, {
    reason: "resignation",
    winner,
    showModal: true,
    celebrate: true
  });
}

function openDrawOfferModal() {
  if (vsComputer || gameOver) return;
  const offerer = turn;
  const opponent = enemyOf(offerer);
  pendingDrawOfferFrom = offerer;
  if (drawModalMessageEl) {
    drawModalMessageEl.textContent = `${colorLabel(offerer)} offers a draw. Does ${colorLabel(opponent)} accept?`;
  }
  setDrawModalVisibility(true);
  setTimeout(() => drawAcceptBtn?.focus?.(), 0);
}

function acceptDrawOffer() {
  if (vsComputer || gameOver || !pendingDrawOfferFrom) {
    setDrawModalVisibility(false);
    pendingDrawOfferFrom = null;
    return;
  }
  endGameWithResult("Draw by Agreement", {
    reason: "draw",
    winner: null,
    showModal: true,
    // Explicitly no celebration on draws.
    celebrate: false
  });
}

function declineDrawOffer() {
  if (!drawModalOpen) return;
  setDrawModalVisibility(false);
  pendingDrawOfferFrom = null;
  setStatus("Draw offer declined.");
  render();
}

function displayRowCol(viewRow, viewCol) {
  if (orientation === "w") return { r: viewRow, c: viewCol };
  return { r: 7 - viewRow, c: 7 - viewCol };
}

function isLegalTarget(r, c) {
  return legalMoves.find(m => m.r === r && m.c === c) || null;
}

function onSquareClick(r, c) {
  if (gameOver || isComputerTurn() || aiThinking) return;
  const piece = board[r][c];

  if (!selected) {
    if (!piece || piece[0] !== turn) return;
    selected = { r, c };
    legalMoves = legalMovesFor(board, r, c);
    render();
    return;
  }

  const move = isLegalTarget(r, c);
  if (move) {
    movePiece(selected, move);
    return;
  }

  if (piece && piece[0] === turn) {
    selected = { r, c };
    legalMoves = legalMovesFor(board, r, c);
  } else {
    selected = null;
    legalMoves = [];
  }
  render();
}

function onDragStart(event, r, c) {
  if (gameOver || isComputerTurn() || aiThinking) {
    event.preventDefault();
    return;
  }
  const piece = board[r][c];
  if (!piece || piece[0] !== turn) {
    event.preventDefault();
    return;
  }

  draggedFrom = { r, c };
  event.dataTransfer.effectAllowed = "move";
  // Required for drop to work reliably in some browsers.
  event.dataTransfer.setData("text/plain", `${r},${c}`);
}

function onDragOver(event) {
  if (!draggedFrom) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
}

function onDrop(event, r, c) {
  event.preventDefault();
  if (!draggedFrom || gameOver || isComputerTurn() || aiThinking) return;

  const moves = legalMovesFor(board, draggedFrom.r, draggedFrom.c);
  const move = moves.find(m => m.r === r && m.c === c);
  if (move) {
    movePiece(draggedFrom, move);
  }
  draggedFrom = null;
}

function onDragEnd() {
  draggedFrom = null;
}

function isComputerTurn() {
  return vsComputer && turn === computerColor && !gameOver;
}

function updateVsComputerButton() {
  if (!vsComputerBtn) return;
  vsComputerBtn.textContent = `Vs Stockfish: ${vsComputer ? "On" : "Off"}`;
  updatePlayerColorButton();
  syncGameActionButtons();
}

function pieceValue(piece) {
  if (!piece) return 0;
  const values = { p: 1, n: 3, b: 3.2, r: 5, q: 9, k: 100 };
  return values[piece[1]] || 0;
}

function cloneCastlingRights(rights) {
  return { wK: rights.wK, wQ: rights.wQ, bK: rights.bK, bQ: rights.bQ };
}

function withState(state, fn) {
  const prevTurn = turn;
  const prevCastling = castling;
  const prevEnPassant = enPassant;
  turn = state.turn;
  castling = state.castling;
  enPassant = state.enPassant;
  try {
    return fn();
  } finally {
    turn = prevTurn;
    castling = prevCastling;
    enPassant = prevEnPassant;
  }
}

function allLegalMovesState(state, color) {
  return withState({ ...state, turn: color }, () => allLegalMoves(state.board, color));
}

function stateFromCurrentBoard() {
  return {
    board: cloneBoard(board),
    turn,
    castling: cloneCastlingRights(castling),
    enPassant: enPassant ? { r: enPassant.r, c: enPassant.c } : null
  };
}

function applyMoveToState(state, entry) {
  const nextBoard = simulateMove(state.board, entry.from, entry.to);
  const moving = state.board[entry.from.r][entry.from.c];
  const target = state.board[entry.to.r][entry.to.c];
  const nextCastling = cloneCastlingRights(state.castling);
  let nextEnPassant = null;

  if (moving === "wk") {
    nextCastling.wK = false;
    nextCastling.wQ = false;
  }
  if (moving === "bk") {
    nextCastling.bK = false;
    nextCastling.bQ = false;
  }
  if (moving === "wr" && entry.from.r === 7 && entry.from.c === 0) nextCastling.wQ = false;
  if (moving === "wr" && entry.from.r === 7 && entry.from.c === 7) nextCastling.wK = false;
  if (moving === "br" && entry.from.r === 0 && entry.from.c === 0) nextCastling.bQ = false;
  if (moving === "br" && entry.from.r === 0 && entry.from.c === 7) nextCastling.bK = false;

  if (target === "wr" && entry.to.r === 7 && entry.to.c === 0) nextCastling.wQ = false;
  if (target === "wr" && entry.to.r === 7 && entry.to.c === 7) nextCastling.wK = false;
  if (target === "br" && entry.to.r === 0 && entry.to.c === 0) nextCastling.bQ = false;
  if (target === "br" && entry.to.r === 0 && entry.to.c === 7) nextCastling.bK = false;

  if (moving && moving[1] === "p" && entry.to.doublePawn) {
    const dir = moving[0] === "w" ? -1 : 1;
    nextEnPassant = { r: entry.from.r + dir, c: entry.from.c };
  }

  return {
    board: nextBoard,
    turn: enemyOf(state.turn),
    castling: nextCastling,
    enPassant: nextEnPassant
  };
}

function pieceSquareBonus(piece, r, c) {
  if (!piece) return 0;
  const color = piece[0];
  const type = piece[1];
  const rr = color === "w" ? 7 - r : r;
  const centerDist = Math.abs(3.5 - c) + Math.abs(3.5 - rr);
  if (type === "p") return (6 - rr) * 0.05 - centerDist * 0.02;
  if (type === "n" || type === "b") return 0.2 - centerDist * 0.04;
  if (type === "r") return (rr > 0 && rr < 7 ? 0.08 : 0) - centerDist * 0.01;
  if (type === "q") return -centerDist * 0.015;
  if (type === "k") return rr <= 1 ? 0.12 : -centerDist * 0.03;
  return 0;
}

function stateToKey(state) {
  const rows = [];
  for (let r = 0; r < 8; r++) {
    let empty = 0;
    let row = "";
    for (let c = 0; c < 8; c++) {
      const piece = state.board[r][c];
      if (!piece) {
        empty++;
      } else {
        if (empty) {
          row += String(empty);
          empty = 0;
        }
        row += fenPiece(piece);
      }
    }
    if (empty) row += String(empty);
    rows.push(row);
  }
  let castle = "";
  if (state.castling.wK) castle += "K";
  if (state.castling.wQ) castle += "Q";
  if (state.castling.bK) castle += "k";
  if (state.castling.bQ) castle += "q";
  if (!castle) castle = "-";
  const ep = state.enPassant ? toAlgebraic(state.enPassant.r, state.enPassant.c) : "-";
  return `${rows.join("/")} ${state.turn} ${castle} ${ep}`;
}

function moveSignature(entry) {
  const from = toAlgebraic(entry.from.r, entry.from.c);
  const to = toAlgebraic(entry.to.r, entry.to.c);
  const promo = entry.to.promotion || "";
  return `${from}${to}${promo}`;
}

function scoreMoveForOrdering(state, entry, perspectiveColor, ttBestSignature = null) {
  const moving = state.board[entry.from.r][entry.from.c];
  if (!moving) return -9999;
  const target = state.board[entry.to.r][entry.to.c];
  let score = 0;
  if (ttBestSignature && moveSignature(entry) === ttBestSignature) score += 2500;
  if (target) score += pieceValue(target) * 10 - pieceValue(moving) * 0.5;
  if (entry.to.enPassant) score += 8;
  if (entry.to.castle) score += 2;
  if (moving[1] === "p" && (entry.to.r === 0 || entry.to.r === 7)) score += 9;
  if (entry.to.r >= 2 && entry.to.r <= 5 && entry.to.c >= 2 && entry.to.c <= 5) score += 0.6;
  if (moving[1] === "k" && entry.to.castle) score += 4;
  return score;
}

function evaluateBoardState(state, perspectiveColor) {
  let score = 0;
  let myBishops = 0;
  let oppBishops = 0;
  let myPawns = 0;
  let oppPawns = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = state.board[r][c];
      if (!piece) continue;
      const sign = piece[0] === perspectiveColor ? 1 : -1;
      score += sign * pieceValue(piece);
      score += sign * pieceSquareBonus(piece, r, c);
      if (piece[1] === "b") {
        if (sign > 0) myBishops++;
        else oppBishops++;
      }
      if (piece[1] === "p") {
        if (sign > 0) myPawns++;
        else oppPawns++;
      }
    }
  }
  if (myBishops >= 2) score += 0.35;
  if (oppBishops >= 2) score -= 0.35;
  score += (myPawns - oppPawns) * 0.03;
  return score;
}

function captureMovesOnly(state, color) {
  const all = allLegalMovesState(state, color);
  return all.filter((entry) => {
    const target = state.board[entry.to.r][entry.to.c];
    const moving = state.board[entry.from.r][entry.from.c];
    if (!moving) return false;
    const isPromotion = moving[1] === "p" && (entry.to.r === 0 || entry.to.r === 7);
    return !!target || !!entry.to.enPassant || isPromotion;
  });
}

function orderedMoves(state, moves, perspectiveColor, ttBestSignature = null) {
  const scored = moves.map((mv) => ({
    mv,
    s: scoreMoveForOrdering(state, mv, perspectiveColor, ttBestSignature)
  }));
  scored.sort((a, b) => b.s - a.s);
  return scored.map((x) => x.mv);
}

function quiescence(state, alpha, beta, perspectiveColor, deadline, tt, ply) {
  if (Date.now() >= deadline) return evaluateBoardState(state, perspectiveColor);
  const sideToMove = state.turn;
  const maximizingNow = sideToMove === perspectiveColor;
  const standPat = evaluateBoardState(state, perspectiveColor);

  if (maximizingNow) {
    if (standPat >= beta) return standPat;
    if (standPat > alpha) alpha = standPat;
  } else {
    if (standPat <= alpha) return standPat;
    if (standPat < beta) beta = standPat;
  }

  if (ply >= 6) return standPat;

  const key = `${stateToKey(state)} q`;
  const cached = tt.get(key);
  const ttBestSignature = cached?.best || null;
  const caps = orderedMoves(state, captureMovesOnly(state, sideToMove), perspectiveColor, ttBestSignature);
  if (!caps.length) return standPat;

  let bestMoveSig = null;
  let best = maximizingNow ? -Infinity : Infinity;
  const alphaOrig = alpha;
  const betaOrig = beta;
  for (const mv of caps) {
    if (Date.now() >= deadline) break;
    const child = applyMoveToState(state, mv);
    const val = quiescence(child, alpha, beta, perspectiveColor, deadline, tt, ply + 1);
    const sig = moveSignature(mv);
    if (maximizingNow) {
      if (val > best) {
        best = val;
        bestMoveSig = sig;
      }
      alpha = Math.max(alpha, best);
    } else {
      if (val < best) {
        best = val;
        bestMoveSig = sig;
      }
      beta = Math.min(beta, best);
    }
    if (beta <= alpha) break;
  }

  if (!Number.isFinite(best)) return standPat;
  let flag = "exact";
  if (best <= alphaOrig) flag = "upper";
  else if (best >= betaOrig) flag = "lower";
  tt.set(key, { depth: 0, score: best, flag, best: bestMoveSig });
  return best;
}

function minimax(state, depth, alpha, beta, perspectiveColor, deadline, tt) {
  if (Date.now() >= deadline) {
    return evaluateBoardState(state, perspectiveColor);
  }
  const key = stateToKey(state);
  const cached = tt.get(key);
  if (cached && cached.depth >= depth) {
    if (cached.flag === "exact") return cached.score;
    if (cached.flag === "lower") alpha = Math.max(alpha, cached.score);
    else if (cached.flag === "upper") beta = Math.min(beta, cached.score);
    if (alpha >= beta) return cached.score;
  }

  const sideToMove = state.turn;
  const maximizingNow = sideToMove === perspectiveColor;
  const moves = allLegalMovesState(state, sideToMove);
  if (!moves.length) {
    const inCheckNow = withState({ ...state, turn: sideToMove }, () => isInCheck(state.board, sideToMove));
    const terminal = inCheckNow ? (maximizingNow ? -100000 - depth : 100000 + depth) : 0;
    tt.set(key, { depth, score: terminal, flag: "exact", best: null });
    return terminal;
  }
  if (depth <= 0) {
    const evalScore = quiescence(state, alpha, beta, perspectiveColor, deadline, tt, 0);
    tt.set(key, { depth, score: evalScore, flag: "exact", best: null });
    return evalScore;
  }
  const ttBestSignature = cached?.best || null;
  const ordered = orderedMoves(state, moves, perspectiveColor, ttBestSignature);
  const alphaOrig = alpha;
  const betaOrig = beta;
  let bestMoveSig = null;

  if (maximizingNow) {
    let best = -Infinity;
    for (const mv of ordered) {
      const child = applyMoveToState({ ...state, turn: sideToMove }, mv);
      const val = minimax(child, depth - 1, alpha, beta, perspectiveColor, deadline, tt);
      if (val > best) {
        best = val;
        bestMoveSig = moveSignature(mv);
      }
      alpha = Math.max(alpha, best);
      if (beta <= alpha || Date.now() >= deadline) break;
    }
    let flag = "exact";
    if (best <= alphaOrig) flag = "upper";
    else if (best >= betaOrig) flag = "lower";
    tt.set(key, { depth, score: best, flag, best: bestMoveSig });
    return best;
  }

  let best = Infinity;
  for (const mv of ordered) {
    const child = applyMoveToState({ ...state, turn: sideToMove }, mv);
    const val = minimax(child, depth - 1, alpha, beta, perspectiveColor, deadline, tt);
    if (val < best) {
      best = val;
      bestMoveSig = moveSignature(mv);
    }
    beta = Math.min(beta, best);
    if (beta <= alpha || Date.now() >= deadline) break;
  }
  let flag = "exact";
  if (best <= alphaOrig) flag = "upper";
  else if (best >= betaOrig) flag = "lower";
  tt.set(key, { depth, score: best, flag, best: bestMoveSig });
  return best;
}

function chooseFallbackDepth() {
  if (computerElo >= 2600) return 8;
  if (computerElo >= 2200) return 7;
  if (computerElo >= 1800) return 6;
  return 4;
}

function fallbackTimeBudgetMs() {
  if (computerElo >= 2600) return 10000;
  if (computerElo >= 2200) return 8000;
  if (computerElo >= 1800) return 5000;
  return 2500;
}

function chooseComputerMove(moves) {
  if (!moves.length) return null;
  const maxDepth = chooseFallbackDepth();
  const rootState = stateFromCurrentBoard();
  const deadline = Date.now() + fallbackTimeBudgetMs();
  const tt = new Map();
  const openingMoves = orderedMoves(rootState, moves, computerColor, null);
  let rootMoves = openingMoves;
  let bestMove = moves[0];
  let bestScore = -Infinity;

  for (let depth = 1; depth <= maxDepth; depth++) {
    if (Date.now() >= deadline) break;
    let currentBestMove = bestMove;
    let currentBestScore = -Infinity;
    for (const mv of rootMoves) {
      if (Date.now() >= deadline) break;
      const child = applyMoveToState(rootState, mv);
      const val = minimax(child, depth - 1, -Infinity, Infinity, computerColor, deadline, tt);
      if (val > currentBestScore) {
        currentBestScore = val;
        currentBestMove = mv;
      }
    }
    if (Date.now() < deadline || currentBestScore > bestScore || depth === 1) {
      bestScore = currentBestScore;
      bestMove = currentBestMove;
      const sig = moveSignature(bestMove);
      rootMoves = orderedMoves(rootState, moves, computerColor, sig);
    }
  }

  return bestMove;
}

function makeFallbackComputerMove() {
  if (!isComputerTurn() || gameOver) return;
  const moves = allLegalMoves(board, computerColor);
  const picked = chooseComputerMove(moves);
  if (!picked) {
    aiThinking = false;
    return;
  }
  pendingFallbackMove = picked;
  if (aiTimer) clearTimeout(aiTimer);
  aiTimer = setTimeout(() => {
    aiTimer = null;
    const next = pendingFallbackMove;
    pendingFallbackMove = null;
    aiThinking = false;
    if (next && isComputerTurn()) movePiece(next.from, next.to);
  }, AI_MOVE_COMMIT_DELAY_MS);
}

function scheduleComputerMove() {
  if (startModalOpen) return;
  if (!isComputerTurn() || aiThinking || gameOver) return;
  if (stockfishLoading) {
    setStatus("Loading Stockfish...");
    if (aiTimer) clearTimeout(aiTimer);
    aiTimer = setTimeout(() => {
      aiTimer = null;
      scheduleComputerMove();
    }, 120);
    return;
  }

  aiThinking = true;
  setStatus("Computer is thinking...");
  render();

  if (aiTimer) clearTimeout(aiTimer);
  aiTimer = setTimeout(() => {
    aiTimer = null;
    if (!isComputerTurn() || gameOver || !aiThinking) return;

    if (stockfish && stockfishReady) {
      awaitingBestMove = true;
      postStockfish("stop");
      postStockfish(`position fen ${boardToFen()}`);
      const moveTime = Math.max(450, Math.min(4500, Math.round(computerElo * 1.15)));
      postStockfish(`go movetime ${moveTime}`);
      return;
    }
    if (stockfishFailed) {
      if (!stockfishLoading && Date.now() >= stockfishRetryAfterMs) {
        stockfishRetryAfterMs = Date.now() + 12000;
        initStockfish();
      }
      setStatus("Stockfish unavailable, using backup AI.");
      render();
      makeFallbackComputerMove();
      return;
    }
    makeFallbackComputerMove();
  }, AI_THINK_START_DELAY_MS);
}

function render() {
  boardEl.innerHTML = "";
  turnEl.textContent = turn === "w" ? "White" : "Black";
  restartAnimation(turnEl, "turn-pop");

  const crownWinner =
    gameOver &&
    gameOverMeta?.winner &&
    (gameOverMeta.reason === "checkmate" || gameOverMeta.reason === "resignation")
      ? gameOverMeta.winner
      : null;
  const crownLoc = crownWinner ? findKing(board, crownWinner) : null;

  for (let vr = 0; vr < 8; vr++) {
    for (let vc = 0; vc < 8; vc++) {
      const { r, c } = displayRowCol(vr, vc);
      const rankLabel = orientation === "w" ? 8 - vr : vr + 1;
      const fileLabel = orientation === "w" ? String.fromCharCode(97 + vc) : String.fromCharCode(104 - vc);
      const square = document.createElement("button");
      square.className = `square ${(vr + vc) % 2 === 0 ? "light" : "dark"}`;
      square.type = "button";
      square.setAttribute("aria-label", `Square ${fileLabel}${rankLabel}`);
      square.dataset.r = String(r);
      square.dataset.c = String(c);

      const piece = board[r][c];
      if (piece) {
        square.classList.add("has-piece");
        const pieceEl = document.createElement("img");
        pieceEl.className = `piece piece-${piece[0]} piece-${piece}`;
        pieceEl.src = pieceImageUrl(piece);
        pieceEl.alt = piece;
        pieceEl.loading = "eager";
        pieceEl.decoding = "async";
        pieceEl.draggable = piece[0] === turn && !gameOver;
        pieceEl.addEventListener("dragstart", (event) => onDragStart(event, r, c));
        pieceEl.addEventListener("dragend", onDragEnd);
        pieceEl.addEventListener("error", () => {
          const fallback = document.createElement("span");
          fallback.className = pieceEl.className;
          fallback.textContent = PIECE_FALLBACK[piece];
          fallback.draggable = pieceEl.draggable;
          fallback.addEventListener("dragstart", (event) => onDragStart(event, r, c));
          fallback.addEventListener("dragend", onDragEnd);
          pieceEl.replaceWith(fallback);
        });
        square.appendChild(pieceEl);
      }

      if (crownLoc && crownLoc.r === r && crownLoc.c === c) {
        square.classList.add("winner-king");
        square.appendChild(createWinnerCrownEl());
      }

      if (vc === 0) {
        square.classList.add("coord-rank");
        square.dataset.rank = String(rankLabel);
      }
      if (vr === 7) {
        square.classList.add("coord-file");
        square.dataset.file = fileLabel;
      }

      if (selected && selected.r === r && selected.c === c) {
        square.classList.add("selected");
      }

      if (lastMove) {
        if (lastMove.from.r === r && lastMove.from.c === c) square.classList.add("last-from");
        if (lastMove.to.r === r && lastMove.to.c === c) square.classList.add("last-to");
      }

      const mv = isLegalTarget(r, c);
      if (mv) {
        square.classList.add(mv.capture ? "capture" : "legal");
      }

      square.addEventListener("click", () => onSquareClick(r, c));
      square.addEventListener("dragover", onDragOver);
      square.addEventListener("drop", (event) => onDrop(event, r, c));
      boardEl.appendChild(square);
    }
  }

  syncGameActionButtons();
}

newGameBtn.addEventListener("click", () => {
  unlockAudioContext();
  const ok = window.confirm("Start a new game? Your current game will be reset.");
  if (!ok) return;
  playNewGameSound();
  setResultModalVisibility(false);
  setDrawModalVisibility(false);
  pendingDrawOfferFrom = null;
  // Re-open the start modal so the player can pick mode/rating/color again.
  syncStartModalUiFromCurrentState();
  setStartModalVisibility(true);
  pauseEngineForModal();
});
flipBoardBtn.addEventListener("click", () => {
  unlockAudioContext();
  playUiClick();
  orientation = orientation === "w" ? "b" : "w";
  render();
});
if (vsComputerBtn) {
  vsComputerBtn.addEventListener("click", () => {
    unlockAudioContext();
    playUiClick();
    if (aiTimer) {
      clearTimeout(aiTimer);
      aiTimer = null;
    }
    pendingFallbackMove = null;
    awaitingBestMove = false;
    if (stockfish) postStockfish("stop");
    aiThinking = false;
    vsComputer = !vsComputer;
    if (vsComputer) {
      setDrawModalVisibility(false);
      pendingDrawOfferFrom = null;
    }
    updateVsComputerButton();
    draggedFrom = null;
    selected = null;
    legalMoves = [];
    if (isComputerTurn()) {
      setStatus("Computer is thinking...");
      render();
      scheduleComputerMove();
    } else {
      setStatus(isInCheck(board, turn) ? "Check." : "Select a piece to move.");
      render();
    }
  });
}

if (toggleColorBtn) {
  toggleColorBtn.addEventListener("click", () => {
    unlockAudioContext();
    playUiClick();
    if (!vsComputer || timelineMoves.length > 0) return;
    setPlayerColor(playerColor() === "w" ? "b" : "w");
    resetGame();
  });
}

if (resignBtn) {
  resignBtn.addEventListener("click", () => {
    unlockAudioContext();
    playUiClick();
    resignGameNow();
  });
}

if (offerDrawBtn) {
  offerDrawBtn.addEventListener("click", () => {
    unlockAudioContext();
    playUiClick();
    openDrawOfferModal();
  });
}

if (resultCloseBtn) {
  resultCloseBtn.addEventListener("click", () => {
    unlockAudioContext();
    playUiClick();
    setResultModalVisibility(false);
  });
}

if (resultNewGameBtn) {
  resultNewGameBtn.addEventListener("click", () => {
    unlockAudioContext();
    playNewGameSound();
    setResultModalVisibility(false);
    setDrawModalVisibility(false);
    pendingDrawOfferFrom = null;
    syncStartModalUiFromCurrentState();
    setStartModalVisibility(true);
    pauseEngineForModal();
  });
}

drawAcceptBtn?.addEventListener("click", () => {
  unlockAudioContext();
  playUiClick();
  acceptDrawOffer();
});

drawDeclineBtn?.addEventListener("click", () => {
  unlockAudioContext();
  playUiClick();
  declineDrawOffer();
});

if (computerRatingEl) {
  computerRatingEl.addEventListener("input", () => {
    computerElo = Number(computerRatingEl.value);
    updateRatingLabel();
    applyStockfishOptions();
  });
}

initStockfish();
initSound();
initMoveHistoryUi();
initTheme();
initPlayerColor();
initStartGameModal();
resetGame();

