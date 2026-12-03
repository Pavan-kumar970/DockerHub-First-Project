const board = document.querySelector("#board");
const status = document.querySelector("#status");
const turnIcon = document.querySelector("#turn-icon");
const turnHint = document.querySelector("#turn-hint");
const turnIndicator = document.querySelector("#turn-indicator");
const resetButton = document.querySelector("#reset");
const resetScoresButton = document.querySelector("#reset-scores");
const computerModeButton = document.querySelector("#mode-computer");
const friendModeButton = document.querySelector("#mode-friend");
const squares = [...board.querySelectorAll(".square")];
const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const scores = { X: 0, O: 0, draws: 0 };
let cells = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
let computerThinking = false;
let isFriendMode = false;
let completedRounds = 0;
let computerTurnTimeout;

function playerName(mark) {
  if (mark === "X") return isFriendMode ? "Player 1" : "You";
  return isFriendMode ? "Player 2" : "Nova";
}

function turnMessage(mark) {
  return mark === "X" && !isFriendMode ? "Your turn" : `${playerName(mark)}'s turn`;
}

function updateTurn(message, mark = currentPlayer, hint = "MAKE IT COUNT") {
  status.textContent = message;
  turnIcon.textContent = mark === "X" ? "×" : "○";
  turnIcon.className = `turn-icon ${mark === "X" ? "turn-x" : "turn-o"}`;
  turnHint.textContent = hint;
  turnIndicator.classList.toggle("is-thinking", computerThinking);
}

function updateScores() {
  document.querySelector("#x-score").textContent = scores.X;
  document.querySelector("#o-score").textContent = scores.O;
  document.querySelector("#draw-score").textContent = scores.draws;
}

function updateMoveCount() {
  document.querySelector("#move-count").textContent = cells.filter(Boolean).length;
}

function updateBoard() {
  squares.forEach((square, index) => {
    const mark = cells[index];
    square.textContent = mark === "X" ? "×" : mark === "O" ? "○" : "";
    square.classList.toggle("mark-x", mark === "X");
    square.classList.toggle("mark-o", mark === "O");
    square.disabled = Boolean(mark) || gameOver || computerThinking;
    square.setAttribute(
      "aria-label",
      `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}, ${mark || "empty"}`,
    );
  });
}

function getWinningLine(position, mark) {
  return winningLines.find((line) => line.every((index) => position[index] === mark));
}

function finishRound(message, winningCells = []) {
  gameOver = true;
  computerThinking = false;
  turnHint.textContent = winningCells.length ? "THREE IN A ROW!" : "WELL PLAYED";
  status.textContent = message;
  turnIndicator.classList.remove("is-thinking");
  winningCells.forEach((index) => squares[index].classList.add("winning-square"));
  updateBoard();
}

function playMove(index, mark) {
  if (gameOver || cells[index]) return;

  cells[index] = mark;
  const winningLine = getWinningLine(cells, mark);
  if (winningLine) {
    scores[mark] += 1;
    updateScores();
    finishRound(`${playerName(mark)} ${mark === "X" && !isFriendMode ? "win" : "wins"}!`, winningLine);
  } else if (cells.every(Boolean)) {
    scores.draws += 1;
    updateScores();
    finishRound("It's a draw!");
  } else {
    currentPlayer = mark === "X" ? "O" : "X";
    computerThinking = !isFriendMode && currentPlayer === "O";
    updateTurn(
      computerThinking ? "Nova is thinking…" : turnMessage(currentPlayer),
      currentPlayer,
      computerThinking ? "PLOTTING A MOVE" : "MAKE IT COUNT",
    );
    updateBoard();
    if (computerThinking) {
      computerTurnTimeout = window.setTimeout(playComputerTurn, 420);
    }
  }
  updateMoveCount();
}

function minimax(position, mark, depth) {
  if (getWinningLine(position, "O")) return 10 - depth;
  if (getWinningLine(position, "X")) return depth - 10;
  if (position.every(Boolean)) return 0;

  const scoresForMoves = [];
  for (let index = 0; index < position.length; index += 1) {
    if (position[index]) continue;
    position[index] = mark;
    scoresForMoves.push(minimax(position, mark === "O" ? "X" : "O", depth + 1));
    position[index] = "";
  }
  return mark === "O" ? Math.max(...scoresForMoves) : Math.min(...scoresForMoves);
}

function playComputerTurn() {
  computerThinking = false;
  if (gameOver || currentPlayer !== "O") return;

  let bestIndex = -1;
  let bestScore = -Infinity;
  for (let index = 0; index < cells.length; index += 1) {
    if (cells[index]) continue;
    cells[index] = "O";
    const score = minimax(cells, "X", 0);
    cells[index] = "";
    if (score > bestScore) {
      bestScore = score;
      bestIndex = index;
    }
  }
  if (bestIndex !== -1) playMove(bestIndex, "O");
}

function playTurn(event) {
  const square = event.target.closest(".square");
  if (!square || gameOver || computerThinking) return;

  const index = Number(square.dataset.index);
  if (cells[index]) return;
  playMove(index, currentPlayer);
}

function startNewGame(advanceRound = true) {
  if (advanceRound && gameOver) {
    completedRounds += 1;
    document.querySelector("#round-number").textContent = String(completedRounds + 1).padStart(2, "0");
  }
  window.clearTimeout(computerTurnTimeout);
  cells = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  computerThinking = false;
  updateTurn(turnMessage("X"), "X");
  updateMoveCount();
  squares.forEach((square) => square.classList.remove("winning-square"));
  updateBoard();
}

function resetScores() {
  scores.X = 0;
  scores.O = 0;
  scores.draws = 0;
  completedRounds = 0;
  document.querySelector("#round-number").textContent = "01";
  updateScores();
  startNewGame(false);
}

function setMode(friendMode) {
  if (isFriendMode === friendMode) return;
  isFriendMode = friendMode;
  computerModeButton.classList.toggle("is-active", !friendMode);
  friendModeButton.classList.toggle("is-active", friendMode);
  computerModeButton.setAttribute("aria-pressed", String(!friendMode));
  friendModeButton.setAttribute("aria-pressed", String(friendMode));
  document.querySelector("#o-label").textContent = friendMode ? "PLAYER 2" : "NOVA";
  resetScores();
}

board.addEventListener("click", playTurn);
resetButton.addEventListener("click", startNewGame);
resetScoresButton.addEventListener("click", resetScores);
computerModeButton.addEventListener("click", () => setMode(false));
friendModeButton.addEventListener("click", () => setMode(true));
updateBoard();
