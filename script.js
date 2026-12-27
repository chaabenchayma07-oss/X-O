var cells = document.getElementsByClassName("cell");
var message = document.getElementById("message");
var newBtn = document.getElementById("newBtn");
var player = "X";      
var moves = 0;        
var playing = true;
var scoreX = 0;
var scoreO = 0;
var draws = 0;
var lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6] ];

function checkWin() {
    for (var i = 0; i < lines.length; i++) {
        var a = cells[lines[i][0]];
        var b = cells[lines[i][1]];
        var c = cells[lines[i][2]];

        if (a.innerHTML == player && b.innerHTML == player && c.innerHTML == player) {
            a.classList.add("win");
            b.classList.add("win");
            c.classList.add("win");
            return true;
        }
    }
    return false;
}

function showScore() {
    document.getElementById("scoreX").innerHTML = scoreX;
    document.getElementById("scoreO").innerHTML = scoreO;
    document.getElementById("draws").innerHTML = draws;
}

function play(e) {
    var cell = e.target;
    if (playing == false || cell.innerHTML != "") {
        return;
    }
    cell.innerHTML = player;
    cell.classList.add(player.toLowerCase());  
    moves++;

    if (checkWin()) {
        message.innerHTML = "Player " + player + " wins!";
        playing = false;
        if (player == "X") {
            scoreX++;
        } else {
            scoreO++;
        }
        showScore();
    } else if (moves == 9) {
        message.innerHTML = "Draw!";
        playing = false;
        draws++;
        showScore();
    } else {
        if (player == "X") {
            player = "O";
        } else {
            player = "X";
        }
        message.innerHTML = "Player " + player + " turn";
    }
}
function newGame() {
    for (var i = 0; i < cells.length; i++) {
        cells[i].innerHTML = "";
        cells[i].className = "cell";
    }
    player = "X";
    moves = 0;
    playing = true;
    message.innerHTML = "Player X starts";
}
newBtn.addEventListener("click", newGame);
for (var i = 0; i < cells.length; i++) {
    cells[i].addEventListener("click", play);
}
