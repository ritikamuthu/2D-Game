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
				x: 60,
				y: 520,
				width: 150,
				height: 16,
				speed: 3,
				minPosition: 40,
				maxPosition: 155,
				boundaryShiftAmount: 10,
				boundaryShiftInterval: 150
			},
			{
				x: 220,
				y: 460,
				width: 120,
				height: 16,
				speed: 2.5,
				movementAxis: "vertical",
				minPosition: 420,
				maxPosition: 480,
				boundaryShiftAmount: 10,
				boundaryShiftInterval: 115
			},
			{
				x: 380,
				y: 400,
				width: 125,
				height: 16,
				speed: 2.8,
				minPosition: 340,
				maxPosition: 455,
				boundaryShiftAmount: 12,
				boundaryShiftInterval: 135
			},
			{
				x: 560,
				y: 345,
				width: 125,
				height: 16,
				speed: 2.5,
				movementAxis: "vertical",
				minPosition: 310,
				maxPosition: 380,
				boundaryShiftAmount: 8,
				boundaryShiftInterval: 105
			},
			{
				x: 730,
				y: 295,
				width: 125,
				height: 16,
				speed: 3,
				minPosition: 690,
				maxPosition: 750,
				boundaryShiftAmount: 10,
				boundaryShiftInterval: 125
			},
			{
				x: 600,
				y: 245,
				width: 125,
				height: 16,
				speed: 2.8,
				movementAxis: "vertical",
				minPosition: 210,
				maxPosition: 280,
				boundaryShiftAmount: 10,
				boundaryShiftInterval: 140
			},
			{
				x: 410,
				y: 200,
				width: 130,
				height: 16,
				speed: 3.5,
				minPosition: 365,
				maxPosition: 470,
				boundaryShiftAmount: 12,
				boundaryShiftInterval: 160
			},
			{
				x: 220,
				y: 255,
				width: 120,
				height: 16,
				speed: 2.6,
				movementAxis: "vertical",
				minPosition: 225,
				maxPosition: 300,
				boundaryShiftAmount: 10,
				boundaryShiftInterval: 120
			},
			{
				x: 70,
				y: 205,
				width: 120,
				height: 16,
				speed: 3,
				minPosition: 50,
				maxPosition: 130,
				boundaryShiftAmount: 10,
				boundaryShiftInterval: 135
			},
			{
				x: 280,
				y: 145,
				width: 130,
				height: 16,
				speed: 3.7,
				minPosition: 235,
				maxPosition: 340,
				boundaryShiftAmount: 12,
				boundaryShiftInterval: 150
			}
		],
		collectibles: [
			{ x: 95, y: 500 },
			{ x: 165, y: 500 },
			{ x: 250, y: 440 },
			{ x: 310, y: 440 },
			{ x: 410, y: 380 },
			{ x: 470, y: 380 },
			{ x: 585, y: 325 },
			{ x: 645, y: 325 },
			{ x: 755, y: 275 },
			{ x: 625, y: 225 },
			{ x: 450, y: 180 },
			{ x: 255, y: 235 },
			{ x: 100, y: 185 },
			{ x: 310, y: 125 }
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
