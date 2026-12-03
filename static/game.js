const board = document.querySelector("#board");
const status = document.querySelector("#status");
const resetButton = document.querySelector("#reset");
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

let cells = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

function finishRound(message, winningCells = []) {
  gameOver = true;
  status.textContent = message;
  for (const index of winningCells) {
    squares[index].classList.add("winning-square");
  }
}

function playTurn(event) {
  const square = event.target.closest(".square");
  if (!square || gameOver) return;

  const index = Number(square.dataset.index);
  if (cells[index]) return;

  cells[index] = currentPlayer;
  square.textContent = currentPlayer;
  square.setAttribute(
    "aria-label",
    `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}, ${currentPlayer}`,
  );
  square.classList.add(currentPlayer === "X" ? "mark-x" : "mark-o");

  const winningLine = winningLines.find((line) =>
    line.every((cellIndex) => cells[cellIndex] === currentPlayer),
  );

  if (winningLine) {
    finishRound(`${currentPlayer} wins!`, winningLine);
  } else if (cells.every(Boolean)) {
    finishRound("It's a draw!");
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    status.textContent = `${currentPlayer}'s turn`;
  }
}

function startNewGame() {
  cells = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  status.textContent = "X's turn";

  for (const square of squares) {
    square.textContent = "";
    square.disabled = false;
    square.classList.remove("mark-x", "mark-o", "winning-square");
    const index = Number(square.dataset.index);
    square.setAttribute(
      "aria-label",
      `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}, empty`,
    );
  }
}

board.addEventListener("click", playTurn);
resetButton.addEventListener("click", startNewGame);
