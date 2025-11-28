let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

function handleClick(index) {
    if (board[index] !== "" || gameOver) return;

    board[index] = currentPlayer;
    document.getElementById(index).innerHTML = currentPlayer;

    if (checkWinner()) {
        document.getElementById("status").innerHTML = currentPlayer + " Wins!";
        gameOver = true;
        return;
    }

    if (board.every(cell => cell !== "")) {
        document.getElementById("status").innerHTML = "It's a Draw!";
        gameOver = true;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    document.getElementById("status").innerHTML = currentPlayer + "'s Turn";
}

// Winning patterns
function checkWinner() {
    const winPatterns = [
        [0,1,2], [3,4,5], [6,7,8],  // rows
        [0,3,6], [1,4,7], [2,5,8],  // columns
        [0,4,8], [2,4,6]            // diagonals
    ];

    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            highlightWinner(pattern);
            return true;
        }
    }
    return false;
}

function highlightWinner(pattern) {
    pattern.forEach(index => {
        document.getElementById(index).style.background = "#4caf50";
        document.getElementById(index).style.color = "white";
    });
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;

    for (let i = 0; i < 9; i++) {
        document.getElementById(i).innerHTML = "";
        document.getElementById(i).style.background = "#fff";
        document.getElementById(i).style.color = "#000";
    }
    document.getElementById("status").innerHTML = "X's Turn";
}
