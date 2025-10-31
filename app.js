const target = document.getElementById("target");
const timeLeftEl = document.getElementById("timeLeft");
const scoreEl = document.getElementById("score");
const streakEl = document.getElementById("streak");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const statusEl = document.getElementById("status");

const LETTERS = "ASDFJKLQWERTYUIOPZXCVBNM";

let timerId = null;
let gameOn = false;
let current = "";
let score = 0;
let streak = 0;
let timeLeft = 30;

function randomLetter() {
  return LETTERS[Math.floor(Math.random() * LETTERS.length)];
}

function setStatus(message, cls = "") {
  statusEl.textContent = message;
  statusEl.className = `status ${cls}`.trim();
}

function updateUi() {
  timeLeftEl.textContent = String(timeLeft);
  scoreEl.textContent = String(score);
  streakEl.textContent = String(streak);
  target.textContent = current || "Press Start";
}

function endGame() {
  gameOn = false;
  clearInterval(timerId);
  timerId = null;
  setStatus(`Time up. Final score: ${score}`, "ok");
  current = "";
  updateUi();
}

function tick() {
  if (!gameOn) return;
  timeLeft -= 1;
  if (timeLeft <= 0) {
    timeLeft = 0;
    endGame();
  }
  updateUi();
}

function startGame() {
  gameOn = true;
  score = 0;
  streak = 0;
  timeLeft = 30;
  current = randomLetter();
  updateUi();
  setStatus("Game started. Type the letter shown.", "ok");
  clearInterval(timerId);
  timerId = setInterval(tick, 1000);
}

function resetGame() {
  gameOn = false;
  clearInterval(timerId);
  timerId = null;
  score = 0;
  streak = 0;
  timeLeft = 30;
  current = "";
  setStatus("Reset complete.");
  updateUi();
}

document.addEventListener("keydown", (event) => {
  if (!gameOn) return;
  const key = event.key.toUpperCase();

  if (key === current) {
    score += 10 + Math.min(20, streak * 2);
    streak += 1;
    current = randomLetter();
    setStatus("Hit!", "ok");
  } else if (/^[A-Z]$/.test(key)) {
    score = Math.max(0, score - 5);
    streak = 0;
    setStatus(`Miss: expected ${current}, got ${key}`, "warn");
  }

  updateUi();
});

startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetGame);

updateUi();
