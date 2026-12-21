const settingsScreen = document.getElementById('settings-screen');
const gameScreen = document.getElementById('game-screen');
const tutorialScreen = document.getElementById('tutorial-screen');
const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const settingsBtn = document.getElementById('settings-btn');
const startBtn = document.getElementById('start-btn');
const tutorialBtn = document.getElementById('tutorial-btn');
const settingsMsg = document.getElementById('settings-msg');
const tutorialContent = document.getElementById('tutorial-content');
const tutorialPrev = document.getElementById('tutorial-prev');
const tutorialNext = document.getElementById('tutorial-next');
const tutorialExit = document.getElementById('tutorial-exit');

const DEFAULTS = { mode: 'pvp', p1: '☀️', p2: '🌈' };
const STORAGE_KEY = 'ttt-settings';
const EMOJIS = ['☀️','🌈','🦁','🐸','🍕','🚀','👽','🐙','🌵','⭐','🔥','🍩','🐝','🎈','🍉','🐳'];

const WINS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

let settings = loadSettings();
let board, current, gameOver;
let tutorialStep = 0;

const TUTORIAL_STEPS = [
  {
    title: '🎯 Grundregel: Drei in einer Reihe',
    board: [null,null,null,null,null,null,null,null,null],
    text: 'Um zu gewinnen, musst du drei deiner Symbole in einer Reihe haben – horizontal, vertikal oder diagonal. Das Feld in der Mitte (Position 5) ist besonders stark, weil es an vier Gewinnlinien teilnimmt.'
  },
  {
    title: '🥇 Optimaler erster Zug: Die Mitte',
    board: [null,null,null,null,'X',null,null,null,null],
    text: 'Wenn du anfängst, nimm IMMER die Mitte. Von dort aus hast du die meisten Möglichkeiten, später zu gewinnen oder zu blocken. Alternativ ist eine Ecke (1, 3, 7 oder 9) ebenfalls sehr gut.'
  },
  {
    title: '🛡️ Verteidigung: Blocke den Gegner',
    board: ['X','X',null,null,'O',null,null,null,null],
    text: 'Wenn der Gegner zwei Symbole in einer Reihe hat, musst du SOFORT blocken! Sonst gewinnt er im nächsten Zug. Hier würde X in Position 3 gewinnen – also muss O dort blocken.'
  },
  {
    title: '⚔️ Angriff: Nutze deine Zwei-er-Reihe',
    board: ['O','O',null,'X',null,null,null,null,null],
    text: 'Wenn du selbst zwei Symbole in einer Reihe hast und das dritte Feld frei ist, nimm es und gewinne! Hier würde O in Position 3 das Spiel für sich entscheiden.'
  },
  {
    title: '🎪 Der Doppelangriff (Fork)',
    board: ['X',null,'O',null,'X',null,'O',null,null],
    text: 'Ein Fork ist, wenn du zwei Bedrohungen gleichzeitig erzeugst. Der Gegner kann nur eine blocken – du gewinnst mit der anderen. Beispiel: Setze in die Mitte, dann in eine Ecke, um zwei Linien gleichzeitig zu bedrohen.'
  },
  {
    title: '🤝 Unentschieden erzwingen',
    board: ['X','O','X','X','O','O','O','X',null],
    text: 'Gegen einen guten Gegenspieler endet fast jedes Spiel unentschieden. Wenn du in der Defensive bist, blocke immer und fülle die freien Felder – so erzwingst du ein Remis statt einer Niederlage.'
  }
];

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.p1 && saved.p2) return Object.assign({}, DEFAULTS, saved);
  } catch (e) { /* ignorieren */ }
  return Object.assign({}, DEFAULTS);
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

function firstEmoji(value) {
  const chars = [...value.trim()];
  return chars.length ? chars[0] : null;
}

function buildEmojiGrid(gridId, pickedId, key) {
  const grid = document.getElementById(gridId);
  grid.innerHTML = '';
  EMOJIS.forEach(emoji => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = emoji;
    if (settings[key] === emoji) btn.classList.add('selected');
    btn.addEventListener('click', () => {
      settings[key] = emoji;
      saveSettings();
      syncSettingsUI();
    });
    grid.appendChild(btn);
  });
  document.getElementById(pickedId).textContent = settings[key];
}

function syncSettingsUI() {
  document.querySelector(`input[name="mode"][value="${settings.mode}"]`).checked = true;
  document.getElementById('custom1').value = '';
  document.getElementById('custom2').value = '';
  buildEmojiGrid('grid1', 'picked1', 'p1');
  buildEmojiGrid('grid2', 'picked2', 'p2');
  settingsMsg.textContent = '';
}

document.querySelectorAll('input[name="mode"]').forEach(radio => {
  radio.addEventListener('change', () => {
    settings.mode = radio.value;
    saveSettings();
  });
});

document.getElementById('custom1').addEventListener('input', e => {
  const emoji = firstEmoji(e.target.value);
  if (emoji) { settings.p1 = emoji; saveSettings(); syncSettingsUI(); e.target.value = ''; }
});
document.getElementById('custom2').addEventListener('input', e => {
  const emoji = firstEmoji(e.target.value);
  if (emoji) { settings.p2 = emoji; saveSettings(); syncSettingsUI(); e.target.value = ''; }
});

startBtn.addEventListener('click', () => {
  if (settings.p1 === settings.p2) {
    settingsMsg.textContent = 'Bitte wähle zwei verschiedene Emojis!';
    return;
  }
  saveSettings();
  settingsScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  initGame();
});

tutorialBtn.addEventListener('click', () => {
  settingsScreen.classList.add('hidden');
  tutorialScreen.classList.remove('hidden');
  tutorialStep = 0;
  renderTutorialStep();
});

settingsBtn.addEventListener('click', () => {
  gameScreen.classList.add('hidden');
  settingsScreen.classList.remove('hidden');
  syncSettingsUI();
});

tutorialExit.addEventListener('click', () => {
  tutorialScreen.classList.add('hidden');
  settingsScreen.classList.remove('hidden');
});

tutorialPrev.addEventListener('click', () => {
  if (tutorialStep > 0) {
    tutorialStep--;
    renderTutorialStep();
  }
});

tutorialNext.addEventListener('click', () => {
  if (tutorialStep < TUTORIAL_STEPS.length - 1) {
    tutorialStep++;
    renderTutorialStep();
  }
});

function renderTutorialStep() {
  const step = TUTORIAL_STEPS[tutorialStep];
  let boardHtml = '<div style="display:grid;grid-template-columns:repeat(3,60px);gap:4px;justify-content:center;margin:12px 0;">';
  for (let i = 0; i < 9; i++) {
    const val = step.board[i] || '';
    const cls = val === 'X' ? 'p1-cell' : val === 'O' ? 'p2-cell' : '';
    boardHtml += `<div style="width:60px;height:60px;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:2rem;${cls ? 'filter:drop-shadow(0 0 5px ' + (val === 'X' ? 'gold' : 'violet') + ');' : ''}">${val}</div>`;
  }
  boardHtml += '</div>';
  tutorialContent.innerHTML = `
    <h2 style="color:#1e5aa8;">Schritt ${tutorialStep + 1} von ${TUTORIAL_STEPS.length}</h2>
    <h3 style="color:#333;">${step.title}</h3>
    ${boardHtml}
    <p style="line-height:1.6;color:#444;">${step.text}</p>
  `;
  tutorialPrev.disabled = tutorialStep === 0;
  tutorialNext.disabled = tutorialStep === TUTORIAL_STEPS.length - 1;
  tutorialPrev.style.opacity = tutorialStep === 0 ? '0.5' : '1';
  tutorialNext.style.opacity = tutorialStep === TUTORIAL_STEPS.length - 1 ? '0.5' : '1';
}

resetBtn.addEventListener('click', initGame);

function initGame() {
  board = Array(9).fill(null);
  current = 'p1';
  gameOver = false;
  boardEl.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('button');
    cell.className = 'cell';
    cell.dataset.index = i;
    cell.addEventListener('click', onClick);
    boardEl.appendChild(cell);
  }
  updateStatus();
}

function updateStatus() {
  if (settings.mode === 'cpu') {
    statusEl.textContent = current === 'p1'
      ? `Dein Zug ${settings.p1}!`
      : `Computer ist am Zug ${settings.p2} ...`;
  } else {
    statusEl.textContent = current === 'p1'
      ? `Spieler 1 (${settings.p1}) ist am Zug!`
      : `Spieler 2 (${settings.p2}) ist am Zug!`;
  }
}

function onClick(e) {
  if (settings.mode === 'cpu' && current === 'p2') return;
  place(+e.target.dataset.index);
  if (!gameOver && settings.mode === 'cpu' && current === 'p2') {
    setTimeout(computerMove, 450);
  }
}

function place(i) {
  if (gameOver || board[i]) return;
  board[i] = current;
  const cell = boardEl.children[i];
  cell.textContent = settings[current];
  cell.classList.add(current === 'p1' ? 'p1-cell' : 'p2-cell');
  cell.disabled = true;

  const winLine = WINS.find(line => line.every(idx => board[idx] === current));
  if (winLine) {
    gameOver = true;
    const winner = settings[current];
    statusEl.textContent = settings.mode === 'cpu' && current === 'p2'
      ? `Der Computer gewinnt ${winner}!`
      : `${winner} gewinnt!`;
    winLine.forEach(idx => boardEl.children[idx].classList.add('win'));
    return;
  }
  if (board.every(Boolean)) {
    gameOver = true;
    statusEl.textContent = 'Unentschieden! Beide teilen sich den Himmel.';
    return;
  }
  current = current === 'p1' ? 'p2' : 'p1';
  updateStatus();
}

function winningMoveFor(player) {
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = player;
      const wins = WINS.some(line => line.every(idx => board[idx] === player));
      board[i] = null;
      if (wins) return i;
    }
  }
  return -1;
}

function computerMove() {
  let move = winningMoveFor('p2');
  if (move === -1) move = winningMoveFor('p1');
  if (move === -1 && !board[4]) move = 4;
  if (move === -1) {
    const corners = [0, 2, 6, 8].filter(i => !board[i]);
    const edges = [1, 3, 5, 7].filter(i => !board[i]);
    const free = corners.concat(edges);
    move = free[Math.floor(Math.random() * free.length)];
  }
  place(move);
}

const cloudConfigs = [
  { width: 120, height: 36, top: '8%',  duration: 55, delay: 0 },
  { width: 90,  height: 28, top: '20%', duration: 75, delay: -30 },
  { width: 150, height: 42, top: '65%', duration: 65, delay: -50 },
  { width: 70,  height: 22, top: '80%', duration: 90, delay: -15 },
];
cloudConfigs.forEach(c => {
  const cloud = document.createElement('div');
  cloud.className = 'cloud';
  cloud.style.width = c.width + 'px';
  cloud.style.height = c.height + 'px';
  cloud.style.top = c.top;
  cloud.style.animationDuration = c.duration + 's';
  cloud.style.animationDelay = c.delay + 's';
  document.body.appendChild(cloud);
});

syncSettingsUI();
