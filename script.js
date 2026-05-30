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
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

restart.addEventListener("click", () => {
    cells.forEach(cell => cell.textContent = "");
    currentPlayer = "X";
});