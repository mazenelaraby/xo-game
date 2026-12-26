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

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;
  cell.setAttribute("aria-label", `Cell ${index + 1}: ${currentPlayer}`);

  const winningCombination = getWinningCombination();

  if (winningCombination) {
    gameActive = false;
    scores[currentPlayer]++;

    winningCombination.forEach((winningIndex) => {
      cells[winningIndex].classList.add("winner");
    });

    statusText.textContent = `Player ${currentPlayer} wins!`;
    turnIndicator.textContent = "✓";
    updateScoreboard();
    return;
  }

  if (board.every((value) => value !== "")) {
    gameActive = false;
    scores.draws++;
    statusText.textContent = "It's a draw!";
    turnIndicator.textContent = "=";
    updateScoreboard();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateTurnDisplay();
}

function restartRound() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "winner");

    const index = Number(cell.dataset.index);
    const row = Math.floor(index / 3) + 1;
    const column = (index % 3) + 1;

    cell.setAttribute("aria-label", `Row ${row}, column ${column}`);
  });

  updateTurnDisplay();
}

function resetScores() {
  scores = { X: 0, O: 0, draws: 0 };
  updateScoreboard();
  restartRound();
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

restartButton.addEventListener("click", restartRound);
resetScoresButton.addEventListener("click", resetScores);

updateScoreboard();
updateTurnDisplay();
