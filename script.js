const cells = document.querySelectorAll(".cell");
const restart = document.getElementById("restart");

let currentPlayer = "X";

cells.forEach(cell => {
    cell.addEventListener("click", () => {

        if(cell.textContent !== "") return;

        cell.textContent = currentPlayer;

        currentPlayer = currentPlayer === "X" ? "O" : "X";
    });
});

restart.addEventListener("click", () => {
    cells.forEach(cell => cell.textContent = "");
    currentPlayer = "X";
});