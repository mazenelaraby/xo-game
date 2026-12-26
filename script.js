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
