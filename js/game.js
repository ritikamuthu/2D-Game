const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");
const keysPressed = new Set();

let gameRunning = false;
let animationFrameId = null;

function clearCanvas() {
	context.clearRect(0, 0, canvas.width, canvas.height);
}

function updateGame() {
	// Game rules and player movement will be added here later.
}

function drawGame() {
	clearCanvas();

	context.fillStyle = "#0b1638";
	context.fillRect(0, 0, canvas.width, canvas.height);

	context.fillStyle = "#f2f7ff";
	context.font = "bold 48px Arial, sans-serif";
	context.textAlign = "center";
	context.textBaseline = "middle";
	context.fillText("Turbo Hopper", canvas.width / 2, canvas.height / 2);
}

function gameLoop() {
	if (!gameRunning) {
		return;
	}

	updateGame();
	drawGame();
	animationFrameId = requestAnimationFrame(gameLoop);
}

function startGame() {
	if (gameRunning) {
		return;
	}

	gameRunning = true;
	gameLoop();
}

function restartGame() {
	gameRunning = false;

	if (animationFrameId !== null) {
		cancelAnimationFrame(animationFrameId);
		animationFrameId = null;
	}

	drawGame();
	startGame();
}

function handleKeyDown(event) {
	keysPressed.add(event.code);

	if (event.code === "Space" && !gameRunning) {
		event.preventDefault();
		startGame();
	}
}

function handleKeyUp(event) {
	keysPressed.delete(event.code);
}

document.getElementById("startGameButton").addEventListener("click", startGame);
document.getElementById("restartButton").addEventListener("click", restartGame);
window.addEventListener("keydown", handleKeyDown);
window.addEventListener("keyup", handleKeyUp);

drawGame();
