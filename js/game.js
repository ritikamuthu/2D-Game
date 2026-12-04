const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");
const keysPressed = new Set();

let player;
let activeLevel;
let platforms = [];
let collectibles = [];
let currentLevelNumber = 1;
let score = 0;
let boostTokensCollected = 0;
let timeRemaining = null;

let gameRunning = false;
let animationFrameId = null;
let lastFrameTime = null;
let timerAccumulator = 0;

function loadSelectedLevel(levelNumber) {
	activeLevel = loadLevel(levelNumber);
	currentLevelNumber = activeLevel.number;
	platforms = activeLevel.platforms;
	collectibles = activeLevel.collectibles;
	player = new Player();
	timeRemaining = activeLevel.timeLimit;
	timerAccumulator = 0;

	updateLevel(currentLevelNumber);
	updateTimer(timeRemaining ?? 0);
}

function clearCanvas() {
	context.clearRect(0, 0, canvas.width, canvas.height);
}

function updateGame(deltaSeconds) {
	if (activeLevel.timeLimit !== null) {
		timerAccumulator += deltaSeconds;
		const elapsedWholeSeconds = Math.floor(timerAccumulator);

		if (elapsedWholeSeconds > 0) {
			timerAccumulator -= elapsedWholeSeconds;
			timeRemaining = Math.max(0, timeRemaining - elapsedWholeSeconds);
			updateTimer(timeRemaining);
		}

		if (timeRemaining === 0) {
			gameRunning = false;
			showGameOverMessage();
			return;
		}
	}

	platforms.forEach((platform) => platform.update());
	player.update(keysPressed, canvas.width, canvas.height, platforms);

	if (player.y > canvas.height) {
		gameRunning = false;
		showGameOverMessage();
		return;
	}

	collectibles.forEach((collectible) => {
		const wasCollected = collectible.collected;
		collectible.update(player);

		if (!wasCollected && collectible.collected) {
			score += 100;
			boostTokensCollected += 1;
			updateScore(score);
			updateBoostTokens(boostTokensCollected);
		}
	});

	if (collectibles.every((collectible) => collectible.collected)) {
		if (currentLevelNumber < 2) {
			loadSelectedLevel(currentLevelNumber + 1);
		} else {
			gameRunning = false;
			showWinMessage();
		}
	}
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

	platforms.forEach((platform) => platform.draw(context));
	collectibles.forEach((collectible) => collectible.draw(context));
	player.draw(context);
}

function gameLoop(timestamp) {
	if (!gameRunning) {
		return;
	}

	const deltaSeconds = lastFrameTime === null ? 0 : (timestamp - lastFrameTime) / 1000;
	lastFrameTime = timestamp;
	updateGame(deltaSeconds);
	drawGame();

	if (gameRunning) {
		animationFrameId = requestAnimationFrame(gameLoop);
	}
}

function startGame() {
	if (gameRunning) {
		return;
	}

	hideGameMessages();
	gameRunning = true;
	lastFrameTime = null;
	animationFrameId = requestAnimationFrame(gameLoop);
}

function restartGame() {
	const levelToRestart = currentLevelNumber;
	gameRunning = false;

	if (animationFrameId !== null) {
		cancelAnimationFrame(animationFrameId);
		animationFrameId = null;
	}

	keysPressed.clear();
	score = 0;
	boostTokensCollected = 0;
	updateScore(score);
	updateBoostTokens(boostTokensCollected);
	loadSelectedLevel(levelToRestart);
	hideGameMessages();
	drawGame();
	startGame();
}

function handleKeyDown(event) {
	keysPressed.add(event.code);

	if (event.code === "Space") {
		event.preventDefault();
		if (!gameRunning) {
			startGame();
		}
	}
}

function handleKeyUp(event) {
	keysPressed.delete(event.code);
}

document.getElementById("startGameButton").addEventListener("click", startGame);
document.getElementById("restartButton").addEventListener("click", restartGame);
window.addEventListener("keydown", handleKeyDown);
window.addEventListener("keyup", handleKeyUp);

loadSelectedLevel(1);
updateScore(score);
updateBoostTokens(boostTokensCollected);
drawGame();
