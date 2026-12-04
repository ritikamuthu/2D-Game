const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const levelElement = document.getElementById("level");
const boostTokensElement = document.getElementById("boostTokens");
const gameMessageElement = document.getElementById("gameMessage");
const winMessageElement = document.getElementById("winMessage");
const finalVictoryMessageElement = document.getElementById("finalVictoryMessage");
const gameOverMessageElement = document.getElementById("gameOverMessage");
const finalScoreMessageElement = document.getElementById("finalScoreMessage");
const startGameButtonElement = document.getElementById("startGameButton");
const continueButtonElement = document.getElementById("continueButton");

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
	finalVictoryMessageElement.hidden = true;
	gameOverMessageElement.hidden = true;
	finalScoreMessageElement.hidden = true;
	restartMessageElement.hidden = true;
	continueButtonElement.hidden = true;
	startGameButtonElement.hidden = false;
}

function showRestartMessage(message) {
	restartMessageElement.textContent = message;
	restartMessageElement.hidden = false;
}

function showFinalScore(score) {
	finalScoreMessageElement.textContent = `Final Score: ${score}`;
	finalScoreMessageElement.hidden = false;
}

function showWinMessage(score) {
	hideGameMessages();
	winMessageElement.textContent = "LEVEL 1 COMPLETE!";
	winMessageElement.hidden = false;
	showFinalScore(score);
	startGameButtonElement.hidden = true;
	continueButtonElement.hidden = false;
	showRestartMessage("Continue to Level 2 or restart to play again.");
}

function showFinalVictoryMessage(score) {
	hideGameMessages();
	finalVictoryMessageElement.hidden = false;
	showFinalScore(score);
	startGameButtonElement.hidden = true;
	showRestartMessage("Restart to play Level 2 again.");
}

function showGameOverMessage(score) {
	hideGameMessages();
	gameOverMessageElement.hidden = false;
	showFinalScore(score);
	startGameButtonElement.hidden = true;
	showRestartMessage("Restart to try again.");
}
