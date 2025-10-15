const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gridSize = 20;
let snake = [{ x: 200, y: 200 }];
let food = randomPosition();
let dx = gridSize;
let dy = 0;
let score = 0;

function randomPosition() {
  return {
    x: Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize,
    y: Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize,
  };
}

function draw() {
  ctx.fillStyle = "#161b22";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00c2ff";
  snake.forEach((part) => ctx.fillRect(part.x, part.y, gridSize, gridSize));

  ctx.fillStyle = "#ff007a";
  ctx.font = "16px Courier New";
  ctx.fillText("BASE", food.x + 2, food.y + 16);

  ctx.fillStyle = "#9be3ff";
  ctx.font = "14px Courier New";
  ctx.fillText("Score: " + score, 10, 20);
}

function update() {
  const head = { x: snake[0].x + dx, y: snake[0].y + dy };
  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    food = randomPosition();
  } else {
    snake.pop();
  }

  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= canvas.width ||
    head.y >= canvas.height ||
    snake
      .slice(1)
      .some((segment) => segment.x === head.x && segment.y === head.y)
  ) {
    resetGame();
  }
}

function resetGame() {
  snake = [{ x: 200, y: 200 }];
  dx = gridSize;
  dy = 0;
  score = 0;
  food = randomPosition();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && dy === 0) (dx = 0), (dy = -gridSize);
  if (e.key === "ArrowDown" && dy === 0) (dx = 0), (dy = gridSize);
  if (e.key === "ArrowLeft" && dx === 0) (dx = -gridSize), (dy = 0);
  if (e.key === "ArrowRight" && dx === 0) (dx = gridSize), (dy = 0);
});

function gameLoop() {
  update();
  draw();
  setTimeout(gameLoop, 120);
}

gameLoop();