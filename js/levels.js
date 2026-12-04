class ShiftingPlatform extends Platform {
	constructor(x, y, width, height, options = {}) {
		super(x, y, width, height, options);
		this.baseMinPosition = this.minPosition;
		this.baseMaxPosition = this.maxPosition;
		this.boundaryShiftAmount = options.boundaryShiftAmount ?? 20;
		this.boundaryShiftInterval = options.boundaryShiftInterval ?? 180;
		this.boundaryShiftFrame = 0;
		this.boundaryShiftDirection = 1;
	}

	update() {
		this.boundaryShiftFrame += 1;

		if (this.boundaryShiftFrame >= this.boundaryShiftInterval) {
			this.boundaryShiftFrame = 0;
			this.boundaryShiftDirection *= -1;

			const boundaryOffset = this.boundaryShiftDirection * this.boundaryShiftAmount;
			this.minPosition = this.baseMinPosition + boundaryOffset;
			this.maxPosition = this.baseMaxPosition + boundaryOffset;
		}

		super.update();
	}
}

const LEVEL_DATA = {
	1: {
		name: "First Steps",
		difficulty: "Beginner",
		timeLimit: null,
		platforms: [
			{ x: 55, y: 520, width: 180, height: 16, speed: 0, minPosition: 55, maxPosition: 55 },
			{ x: 250, y: 455, width: 145, height: 16, speed: 0.6, minPosition: 225, maxPosition: 365 },
			{ x: 485, y: 395, width: 145, height: 16, speed: 0.4, minPosition: 465, maxPosition: 510 },
			{
				x: 690,
				y: 330,
				width: 150,
				height: 16,
				speed: 0.5,
				movementAxis: "vertical",
				minPosition: 300,
				maxPosition: 350
			}
		],
		collectibles: [
			{ x: 170, y: 500 },
			{ x: 205, y: 500 },
			{ x: 280, y: 435 },
			{ x: 350, y: 435 },
			{ x: 515, y: 375 },
			{ x: 590, y: 375 },
			{ x: 720, y: 310 },
			{ x: 800, y: 310 }
		]
	},
	2: {
		name: "Turbo Run",
		difficulty: "Hard",
		timeLimit: 60,
		platforms: [
			{
				x: 55,
				y: 520,
				width: 150,
				height: 16,
				speed: 3,
				minPosition: 55,
				maxPosition: 245,
				boundaryShiftAmount: 18,
				boundaryShiftInterval: 150
			},
			{
				x: 285,
				y: 455,
				width: 135,
				height: 16,
				speed: 2.5,
				movementAxis: "vertical",
				minPosition: 410,
				maxPosition: 480,
				boundaryShiftAmount: 15,
				boundaryShiftInterval: 120
			},
			{
				x: 490,
				y: 385,
				width: 130,
				height: 16,
				speed: 3.5,
				minPosition: 445,
				maxPosition: 665,
				boundaryShiftAmount: 24,
				boundaryShiftInterval: 135
			},
			{
				x: 700,
				y: 320,
				width: 135,
				height: 16,
				speed: 3,
				movementAxis: "vertical",
				minPosition: 275,
				maxPosition: 355,
				boundaryShiftAmount: 15,
				boundaryShiftInterval: 105
			},
			{
				x: 420,
				y: 285,
				width: 135,
				height: 16,
				speed: 4,
				minPosition: 365,
				maxPosition: 565,
				boundaryShiftAmount: 22,
				boundaryShiftInterval: 165
			}
		],
		collectibles: [
			{ x: 110, y: 500 },
			{ x: 185, y: 500 },
			{ x: 330, y: 435 },
			{ x: 390, y: 435 },
			{ x: 535, y: 365 },
			{ x: 595, y: 365 },
			{ x: 745, y: 300 },
			{ x: 465, y: 265 }
		]
	}
};

function createPlatformFromData(platformData) {
	const options = { ...platformData };
	const x = options.x;
	const y = options.y;
	const width = options.width;
	const height = options.height;
	delete options.x;
	delete options.y;
	delete options.width;
	delete options.height;

	if (options.boundaryShiftAmount !== undefined) {
		return new ShiftingPlatform(x, y, width, height, options);
	}

	return new Platform(x, y, width, height, options);
}

function loadLevel(levelNumber) {
	const levelData = LEVEL_DATA[levelNumber];

	if (!levelData) {
		throw new Error(`Unknown level: ${levelNumber}`);
	}

	return {
		number: levelNumber,
		name: levelData.name,
		difficulty: levelData.difficulty,
		timeLimit: levelData.timeLimit,
		platforms: levelData.platforms.map(createPlatformFromData),
		collectibles: levelData.collectibles.map(
			(collectibleData) => new Collectible(collectibleData.x, collectibleData.y, collectibleData.radius)
		)
	};
}
