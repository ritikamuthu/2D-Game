const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const levelElement = document.getElementById("level");
const boostTokensElement = document.getElementById("boostTokens");
const gameMessageElement = document.getElementById("gameMessage");
const winMessageElement = document.getElementById("winMessage");
const gameOverMessageElement = document.getElementById("gameOverMessage");

const restartMessageElement = document.createElement("p");
restartMessageElement.id = "restartMessage";
restartMessageElement.textContent = "Press Restart to play again.";
restartMessageElement.hidden = true;
gameMessageElement.appendChild(restartMessageElement);

function updateScore(score) {
	scoreElement.textContent = score;
}

function updateTimer(secondsRemaining) {
	timerElement.textContent = Math.max(0, Math.ceil(secondsRemaining));
}

function updateLevel(levelNumber) {
	levelElement.textContent = levelNumber;
}

function updateBoostTokens(tokenCount) {
	boostTokensElement.textContent = tokenCount;
}

function hideGameMessages() {
	winMessageElement.hidden = true;
	gameOverMessageElement.hidden = true;
	restartMessageElement.hidden = true;
}

function showRestartMessage() {
	restartMessageElement.hidden = false;
}

function showWinMessage() {
	hideGameMessages();
	winMessageElement.hidden = false;
	showRestartMessage();
}

function showGameOverMessage() {
	hideGameMessages();
	gameOverMessageElement.hidden = false;
	showRestartMessage();
}
