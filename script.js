const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");
const turnIndicator = document.getElementById("turn-indicator");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

function updateTurnDisplay() {
  turnIndicator.textContent = currentPlayer;

  turnIndicator.style.color =
    currentPlayer === "X" ? "var(--cyan)" : "var(--pink)";

  statusText.textContent = `Player ${currentPlayer}'s turn`;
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

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  updateTurnDisplay();
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

updateTurnDisplay();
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
function getWinningCombination() {
  return winningCombinations.find(
    ([a, b, c]) =>
      board[a] !== "" && board[a] === board[b] && board[b] === board[c],
  );
}
const winningCombination = getWinningCombination();

if (winningCombination) {
  gameActive = false;

  winningCombination.forEach((index) => {
    cells[index].classList.add("winning");
  });

  statusText.textContent = `Player ${currentPlayer} wins!`;
  turnIndicator.textContent = "✓";

  return;
}
if (board.every((value) => value !== "")) {
  gameActive = false;

  statusText.textContent = "It's a draw!";
  turnIndicator.textContent = "=";

  return;
}
