const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const turnIndicator = document.getElementById("turn-indicator");
const restartButton = document.getElementById("restart");
const resetScoresButton = document.getElementById("reset-scores");

const scoreXElement = document.getElementById("score-x");
const scoreOElement = document.getElementById("score-o");
const scoreDrawElement = document.getElementById("score-draw");

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let scores = { X: 0, O: 0, draws: 0 };

function updateScoreboard() {
  scoreXElement.textContent = scores.X;
  scoreOElement.textContent = scores.O;
  scoreDrawElement.textContent = scores.draws;
}

function updateTurnDisplay() {
  turnIndicator.textContent = currentPlayer;
  turnIndicator.style.color =
    currentPlayer === "X" ? "var(--cyan)" : "var(--pink)";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function getWinningCombination() {
  return winningCombinations.find(
    ([a, b, c]) =>
      board[a] !== "" && board[a] === board[b] && board[b] === board[c],
  );
}
