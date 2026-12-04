# Turbo Hopper (G0124)

Turbo Hopper is a browser-based 2D arcade platform game. Guide the player across moving platforms, collect every boost token, and complete two increasingly challenging levels.

## Objective

Collect all boost tokens in each level without falling below the canvas. Each token adds 100 points. Complete Level 1 to unlock Level 2, then collect every token before its countdown reaches zero.

## Features

- 900 × 600 HTML5 Canvas game area
- Horizontal movement, jumping, gravity, and platform landing collisions
- Static and moving platforms, including vertical movement and shifting boundaries
- Boost-token collection and score tracking
- HUD for score, timer, level, and collected tokens
- Level completion, final victory, and game-over screens
- Restart restores the current level; progress earned in earlier levels is preserved
- Responsive arcade-themed layout built with CSS

## Levels

### Level 1: First Steps

Beginner-friendly and untimed. The level has four platforms at different heights: one static platform, two slowly moving horizontally, and one moving vertically. Collect all eight boost tokens to complete the level and reveal the Continue to Level 2 option.

### Level 2: Turbo Run

A harder, timed level with ten faster-moving platforms. Platforms move horizontally and vertically, and their movement boundaries shift over time. Collect all fourteen boost tokens within 60 seconds to achieve Final Victory.

## Controls

| Input | Action |
| --- | --- |
| Left Arrow or A | Move left |
| Right Arrow or D | Move right |
| Space | Jump; start a ready game; continue from Level 1 completion |
| Start Game button | Start the game |
| Continue to Level 2 button | Begin Level 2 after completing Level 1 |
| Restart button | Restart the current level |

## Technologies

- HTML5 for the page structure
- CSS3 for the responsive interface and visual theme
- JavaScript for game logic and level management
- HTML5 Canvas 2D API for rendering the game

No external JavaScript libraries or package installation are required.

## Project Structure

```text
Turbo Hopper/
├── index.html
├── README.md
├── CSS/
│   └── style.css
└── JS/
	├── collectibles.js
	├── game.js
	├── levels.js
	├── platforms.js
	├── player.js
	└── ui.js
```

## Run with VS Code Live Server

1. Open the Turbo Hopper project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Open `index.html` in the editor.
4. Select **Go Live** in the VS Code status bar, or right-click `index.html` and select **Open with Live Server**.
5. The game opens in your browser. Use Start Game to begin.

## Future Improvements

- Add audio effects and background music.
- Add more levels, platform types, and token placements.
- Add touch controls for mobile play.
- Add pause/resume and a persistent high-score table.
- Add gamepad support and configurable controls.
