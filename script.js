const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');

let currentPlayer = 'X';
let gameActive = true;
let boardState = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
    new Array(0, 1, 2),
    new Array(3, 4, 5),
    new Array(6, 7, 8),
    new Array(0, 3, 6),
    new Array(1, 4, 7),
    new Array(2, 5, 8),
    new Array(0, 4, 8),
    new Array(2, 4, 6)
];

function handleCellClick(event) {
    const clickedCell = event.target;
    const cellIndex = Number(clickedCell.getAttribute('data-index'));

    if (boardState[cellIndex] !== "" || !gameActive) {
        return;
    }

    boardState[cellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

function checkWinner() {
    let winningCombo = null;

    for (let i = 0; i < winningConditions.length; i++) {
        const a = winningConditions[i][0];
        const b = winningConditions[i][1];
        const c = winningConditions[i][2];

        if (boardState[a] !== "" && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            winningCombo = new Array(a, b, c);
            break;
        }
    }

    if (winningCombo) {
        statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
        gameActive = false;
        drawWinningLine(winningCombo[0], winningCombo[2]);
        return;
    }

    if (!boardState.includes("")) {
        statusText.textContent = "Game Draw! 🤝";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function drawWinningLine(startIndex, endIndex) {
    const startCell = cells[startIndex];
    const endCell = cells[endIndex];

    const startX = startCell.offsetLeft + startCell.offsetWidth / 2;
    const startY = startCell.offsetTop + startCell.offsetHeight / 2;
    const endX = endCell.offsetLeft + endCell.offsetWidth / 2;
    const endY = endCell.offsetTop + endCell.offsetHeight / 2;

    const length = Math.hypot(endX - startX, endY - startY);
    const angle = Math.atan2(endY - startY, endX - startX) * (180 / Math.PI);

    const line = document.createElement('div');
    line.classList.add('win-line');
    line.style.left = `${startX}px`;
    line.style.top = `${startY - 3}px`;
    line.style.width = `${length}px`;
    line.style.transform = `rotate(${angle}deg)`;

    board.appendChild(line);
}

function restartGame() {
    currentPlayer = 'X';
    gameActive = true;
    boardState = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = "Player X's Turn";

    const existingLine = document.querySelector('.win-line');
    if (existingLine) {
        existingLine.remove();
    }

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('x', 'o');
    });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
