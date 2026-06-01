const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const bestScoreEl = document.getElementById("bestScore");
const speedEl = document.getElementById("speed");
const speedInput = document.getElementById("speedInput");
const overlay = document.getElementById("overlay");
const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

const cells = 26;
const cellSize = canvas.width / cells;
const startState = [{ x: 8, y: 13 }, { x: 7, y: 13 }, { x: 6, y: 13 }];
const keyMap = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right"
};
const vectors = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
};

let snake;
let food;
let direction;
let queuedDirection;
let score;
let bestScore = Number(localStorage.getItem("snakeBestScore") || 0);
let speedMultiplier = Number(localStorage.getItem("snakeSpeedMultiplier") || speedInput.value);
let running = false;
let gameOver = false;
let tickTimer;

speedInput.value = String(speedMultiplier);
bestScoreEl.textContent = bestScore;
reset();
draw();

function reset() {
    snake = startState.map(part => ({ ...part }));
    direction = "right";
    queuedDirection = "right";
    score = 0;
    gameOver = false;
    food = spawnFood();
    updateHud();
}

function start() {
    randomizeSpeed();
    reset();
    running = true;
    overlay.classList.add("hidden");
    clearTimeout(tickTimer);
    loop();
}

function loop() {
    step();
    draw();
    if (running) {
        tickTimer = setTimeout(loop, tickDelay());
    }
}

function step() {
    direction = queuedDirection;
    const vector = vectors[direction];
    const head = wrapPosition({
        x: snake[0].x + vector.x,
        y: snake[0].y + vector.y
    });

    if (hitSelf(head)) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score += 10;
        if (score > bestScore) {
            bestScore = score;
            localStorage.setItem("snakeBestScore", String(bestScore));
        }
        food = spawnFood();
        updateHud();
    } else {
        snake.pop();
    }
}

function draw() {
    drawBoard();
    drawFood();
    drawSnake();
}

function drawBoard() {
    ctx.fillStyle = "#181d21";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
    ctx.lineWidth = 1;

    for (let i = 0; i <= cells; i++) {
        const pos = i * cellSize;
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, pos);
        ctx.lineTo(canvas.width, pos);
        ctx.stroke();
    }
}

function drawSnake() {
    snake.forEach((part, index) => {
        const inset = index === 0 ? 2 : 3;
        const x = part.x * cellSize + inset;
        const y = part.y * cellSize + inset;
        const size = cellSize - inset * 2;

        ctx.fillStyle = index === 0 ? "#42d392" : "#2fb579";
        roundRect(x, y, size, size, 6);
        ctx.fill();

        if (index === 0) {
            ctx.fillStyle = "#0d2419";
            const eyeSize = 3.5;
            const eyes = eyePositions(part);
            ctx.beginPath();
            ctx.arc(eyes[0].x, eyes[0].y, eyeSize, 0, Math.PI * 2);
            ctx.arc(eyes[1].x, eyes[1].y, eyeSize, 0, Math.PI * 2);
            ctx.fill();
        }
    });
}

function drawFood() {
    const centerX = food.x * cellSize + cellSize / 2;
    const centerY = food.y * cellSize + cellSize / 2;
    ctx.fillStyle = "#ff5c5c";
    ctx.beginPath();
    ctx.arc(centerX, centerY, cellSize * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
    ctx.beginPath();
    ctx.arc(centerX - 3, centerY - 4, cellSize * 0.1, 0, Math.PI * 2);
    ctx.fill();
}

function eyePositions(head) {
    const baseX = head.x * cellSize;
    const baseY = head.y * cellSize;
    const near = cellSize * 0.32;
    const far = cellSize * 0.68;

    if (direction === "up") return [{ x: baseX + near, y: baseY + near }, { x: baseX + far, y: baseY + near }];
    if (direction === "down") return [{ x: baseX + near, y: baseY + far }, { x: baseX + far, y: baseY + far }];
    if (direction === "left") return [{ x: baseX + near, y: baseY + near }, { x: baseX + near, y: baseY + far }];
    return [{ x: baseX + far, y: baseY + near }, { x: baseX + far, y: baseY + far }];
}

function roundRect(x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
}

function spawnFood() {
    let candidate;
    do {
        candidate = {
            x: Math.floor(Math.random() * cells),
            y: Math.floor(Math.random() * cells)
        };
    } while (snake.some(part => part.x === candidate.x && part.y === candidate.y));
    return candidate;
}

function tickDelay() {
    const baseDelay = Math.max(72, 150 - Math.floor(score / 50) * 10);
    return Math.max(35, baseDelay / speedMultiplier);
}

function speedLabel() {
    return `${speedMultiplier.toFixed(1)}x`;
}

function setSpeedMultiplier(nextSpeed) {
    speedMultiplier = nextSpeed;
    speedInput.value = String(speedMultiplier);
    localStorage.setItem("snakeSpeedMultiplier", String(speedMultiplier));
    updateHud();
}

function randomizeSpeed() {
    const minSpeed = Number(speedInput.min);
    const maxSpeed = Number(speedInput.max);
    const speedStep = Number(speedInput.step);
    const stepCount = Math.round((maxSpeed - minSpeed) / speedStep);
    const randomStep = Math.floor(Math.random() * (stepCount + 1));
    const nextSpeed = Number((minSpeed + randomStep * speedStep).toFixed(1));
    setSpeedMultiplier(nextSpeed);
}

function updateHud() {
    scoreEl.textContent = score;
    bestScoreEl.textContent = bestScore;
    speedEl.textContent = speedLabel();
}

function wrapPosition(position) {
    return {
        x: (position.x + cells) % cells,
        y: (position.y + cells) % cells
    };
}

function hitSelf(position) {
    return snake.some(part => part.x === position.x && part.y === position.y);
}

function endGame() {
    running = false;
    gameOver = true;
    clearTimeout(tickTimer);
    overlay.querySelector("h1").textContent = "遊戲結束";
    overlay.querySelector("p").textContent = `本局分數 ${score}。按空白鍵或點擊按鈕重新開始。`;
    startButton.textContent = "再玩一次";
    overlay.classList.remove("hidden");
}

function setDirection(nextDirection) {
    const current = vectors[direction];
    const next = vectors[nextDirection];
    if (current.x + next.x === 0 && current.y + next.y === 0) {
        return;
    }
    queuedDirection = nextDirection;
}

document.addEventListener("keydown", event => {
    if (event.target === speedInput) {
        return;
    }

    if (event.code === "Space") {
        event.preventDefault();
        if (!running) start();
        return;
    }

    const nextDirection = keyMap[event.code];
    if (nextDirection) {
        event.preventDefault();
        if (!running && !gameOver) start();
        setDirection(nextDirection);
    }
});

document.querySelectorAll("[data-dir]").forEach(button => {
    button.addEventListener("click", () => {
        if (!running && !gameOver) start();
        setDirection(button.dataset.dir);
    });
});

speedInput.addEventListener("input", () => {
    setSpeedMultiplier(Number(speedInput.value));
});

startButton.addEventListener("click", () => {
    overlay.querySelector("h1").textContent = "貪食蛇";
    overlay.querySelector("p").textContent = "按空白鍵開始，使用方向鍵或 WASD 操作。";
    startButton.textContent = "開始遊戲";
    start();
});

restartButton.addEventListener("click", () => {
    overlay.querySelector("h1").textContent = "貪食蛇";
    overlay.querySelector("p").textContent = "按空白鍵開始，使用方向鍵或 WASD 操作。";
    startButton.textContent = "開始遊戲";
    start();
});
