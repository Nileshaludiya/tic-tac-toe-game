let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");

let winner = document.querySelector("#msg");

let new_game = document.querySelector("#new-btn");
let reset_game = document.querySelector("#reset-btn");

let warning = document.querySelector("#warning");

let playerX = document.querySelector("#playerX");
let playerO = document.querySelector("#playerO");

let gameOver = false;
let turnO = true;
let count = 0;

const winPartterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (gameOver) return;

        if (turnO) {
            box.innerText = "O";
            box.style.color = "blue";
            turnO = false;

            playerO.classList.remove("active");
            playerX.classList.add("active");
        }
        else {
            box.innerText = "X";
            box.style.color = "red";
            turnO = true

            playerX.classList.remove("active");
            playerO.classList.add("active");
        }
        box.disabled = true;
        count++;
        checkWinner();
    })
})

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true
    }
}

const checkWinner = () => {
    for (let pattern of winPartterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {

                boxes[pattern[0]].classList.add("win")
                boxes[pattern[1]].classList.add("win")
                boxes[pattern[2]].classList.add("win")

                winner.innerText = `Winner is ${pos1val}`
                warning.innerText = "⚠️ Game Over! Click New Game";
                gameOver = true;
                disableBoxes()
            }
        }
    }
    if (count === 9 && !gameOver) {
        winner.innerText = "🤝Match Draw";
        warning.innerText = "Click New Game";
        gameOver = true;
    }
}

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("win")

    }
}

const resetGame = () => {
    turnO = true;
    gameOver = false;
    count = 0;

    winner.innerText = "";
    warning.innerText = "";

    playerX.classList.remove("active");
    playerO.classList.add("active");


    enableBoxes();
}

new_game.addEventListener("click", resetGame)
reset_game.addEventListener("click", resetGame)
