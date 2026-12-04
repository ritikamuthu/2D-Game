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
let levelStartScore = 0;
let levelStartBoostTokens = 0;
let timeRemaining = null;

let gameRunning = false;
let gameState = "ready";
let animationFrameId = null;
let lastFrameTime = null;
let timerAccumulator = 0;

function loadSelectedLevel(levelNumber, saveProgressCheckpoint = true) {
	if (saveProgressCheckpoint) {
		levelStartScore = score;
		levelStartBoostTokens = boostTokensCollected;
	}

	activeLevel = loadLevel(levelNumber);
	currentLevelNumber = activeLevel.number;
	platforms = activeLevel.platforms;
	collectibles = activeLevel.collectibles;
	player = new Player();
	timeRemaining = activeLevel.timeLimit;
	timerAccumulator = 0;

	updateLevel(currentLevelNumber);
	updateTimer(timeRemaining ?? 0);
	updateScore(score);
	updateBoostTokens(boostTokensCollected);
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
			gameState = "gameOver";
			showGameOverMessage(score);
			return;
		}
	}

	platforms.forEach((platform) => platform.update());
	player.update(keysPressed, canvas.width, canvas.height, platforms);

	if (player.y > canvas.height) {
		gameRunning = false;
		gameState = "gameOver";
		showGameOverMessage(score);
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
		gameRunning = false;
		if (currentLevelNumber === 1) {
			gameState = "levelComplete";
			showWinMessage(score);
		} else {
			gameState = "victory";
			showFinalVictoryMessage(score);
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
	if (gameRunning || gameState !== "ready") {
		return;
	}

	hideGameMessages();
	gameState = "playing";
	gameRunning = true;
	lastFrameTime = null;
	animationFrameId = requestAnimationFrame(gameLoop);
}

function continueToNextLevel() {
	if (gameState !== "levelComplete") {
		return;
	}

	keysPressed.clear();
	loadSelectedLevel(2);
	gameState = "ready";
	hideGameMessages();
	drawGame();
	startGame();
}

function restartGame() {
	const levelToRestart = currentLevelNumber;
	gameRunning = false;

	if (animationFrameId !== null) {
		cancelAnimationFrame(animationFrameId);
		animationFrameId = null;
	}

	keysPressed.clear();
	gameState = "ready";
	score = levelStartScore;
	boostTokensCollected = levelStartBoostTokens;
	loadSelectedLevel(levelToRestart, false);
	hideGameMessages();
	drawGame();
	startGame();
}

function handleKeyDown(event) {
	keysPressed.add(event.code);

	if (event.code === "Space") {
		event.preventDefault();
		if (gameState === "levelComplete") {
			continueToNextLevel();
		} else if (gameState === "ready") {
			startGame();
		}
	}
}

function handleKeyUp(event) {
	keysPressed.delete(event.code);
}

document.getElementById("startGameButton").addEventListener("click", startGame);
document.getElementById("continueButton").addEventListener("click", continueToNextLevel);
document.getElementById("restartButton").addEventListener("click", restartGame);
window.addEventListener("keydown", handleKeyDown);
window.addEventListener("keyup", handleKeyUp);

function addTouchControl(buttonId, key) {
    const button = document.getElementById(buttonId);

    button.addEventListener("touchstart", (event) => {
        event.preventDefault();
        keysPressed.add(key);
    });

    button.addEventListener("touchend", (event) => {
        event.preventDefault();
        keysPressed.delete(key);
    });

    button.addEventListener("touchcancel", () => {
        keysPressed.delete(key);
    });
}

addTouchControl("leftButton", "ArrowLeft");
addTouchControl("rightButton", "ArrowRight");
addTouchControl("jumpButton", "Space");
loadSelectedLevel(1);
updateScore(score);
updateBoostTokens(boostTokensCollected);
drawGame();
