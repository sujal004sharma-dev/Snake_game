const board = document.querySelector(".board");
const StartButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const StartGameModal = document.querySelector(".start-game");
const GameOverModal = document.querySelector(".game-over");
const RestartButton = document.querySelector(" .btn-restart")
const highscoreelement=document.querySelector("#high-score");
const scoreelement=document.querySelector("#score");
const timeelement=document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

let highscore=localStorage.getItem("highscore")||0;
let score=0;
let time=`00:00`;

highscoreelement.textContent=highscore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalid = null;
let timerintervalid=null;

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

let blocks = [];
let snake = [{
    x: 1,
    y: 3
},
{
    x: 1,
    y: 4
},
{
    x: 1,
    y: 5
}]
let direction = 'right';


for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block")
        board.appendChild(block);
        // block.innerText = `${row}-${col}`
        blocks[`${row}-${col}`] = block
    }
}

function render() {
    let head = null;
    //logic for food to render
    blocks[`${food.x}-${food.y}`].classList.add("food");


    // /logic to move the snake.
    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y }
    }
    else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }

    //wall collison logic
    if (head.x < 0 || head.y < 0 || head.x >= rows || head.y >= cols) {
        // alert("Game Over");
        clearInterval(intervalid);
        scoreelement.textContent=0;
        time=`00:00`;

        //logic for displaying alternate when game starts and over.
        modal.style.display = "flex";
        StartGameModal.style.display = "none";
        GameOverModal.style.display = "flex";
    }

    // /Logic for food eating
    if (head.x == food.x && head.y == food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

        score+=10;
        scoreelement.textContent=score;

        if(score>highscore){
            highscore=score;
            localStorage.setItem("highscore",highscore.toString())
        }
        snake.unshift(head);
        return;
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })
    snake.unshift(head);
    snake.pop();
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill")
    })


}

//Logic for Starting the Game
StartButton.addEventListener("click", () => {
    modal.style.display = "none";
    intervalid = setInterval(() => {
        render();
    }, 300);
    timerintervalid=setInterval(()=>{
        let [min,sec]=time.split(":").map(Number);//DESTRUCTURING

        if(sec==59){
            min+=1;
            sec=0
        }
        else{
            sec+=1;
        }

        time=`${min}:${sec}`;
        timeelement.textContent=time;
    },1000)
})

RestartButton.addEventListener("click", restartGame)

function restartGame() {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
   

    score=0;
    time=`00:00`

    scoreelement.textContent=score;
    time.textContent=time;
    highscore.textContent=highscore;


    modal.style.display = "none";
    snake = [{
        x: 1,
        y: 3
    },
    {
        x: 1,
        y: 4
    },
    {
        x: 1,
        y: 5
    }]

    direction = 'right';

    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
    intervalid = setInterval(() => {
        render();
    }, 300);

}



addEventListener("keydown", (event) => {
    if (event.key == "ArrowUp") {
        direction = "up";
    }
    else if (event.key == "ArrowDown") {
        direction = "down";
    }
    else if (event.key == "ArrowLeft") {
        direction = "left";
    }
    else if (event.key == "ArrowRight") {
        direction = "right";
    }
})