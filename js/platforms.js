class Platform {
	constructor(x, y, width = 140, height = 16, options = {}) {
		this.x = x;
		this.y = y;
		this.previousX = x;
		this.previousY = y;
		this.width = width;
		this.height = height;
		this.color = options.color ?? "#68f0ff";
		this.speed = options.speed ?? 2;
		this.direction = options.direction < 0 ? -1 : 1;
		this.movementAxis = options.movementAxis === "vertical" ? "vertical" : "horizontal";

		const startingPosition = this.movementAxis === "horizontal" ? this.x : this.y;
		this.minPosition = options.minPosition ?? startingPosition;
		this.maxPosition = options.maxPosition ?? this.minPosition + 150;
	}

	update() {
		this.previousX = this.x;
		this.previousY = this.y;

		const isHorizontal = this.movementAxis === "horizontal";
		const currentPosition = isHorizontal ? this.x : this.y;
		const nextPosition = currentPosition + this.speed * this.direction;

		if (nextPosition <= this.minPosition) {
			this.direction = 1;
		} else if (nextPosition >= this.maxPosition) {
			this.direction = -1;
		}

		const boundedPosition = Math.max(
			this.minPosition,
			Math.min(nextPosition, this.maxPosition)
		);

		if (isHorizontal) {
			this.x = boundedPosition;
		} else {
			this.y = boundedPosition;
		}
	}

	draw(ctx) {
		ctx.save();
		ctx.fillStyle = this.color;
		ctx.shadowColor = this.color;
		ctx.shadowBlur = 12;
		ctx.fillRect(this.x, this.y, this.width, this.height);

		ctx.shadowBlur = 0;
		ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
		ctx.fillRect(this.x, this.y, this.width, Math.min(3, this.height));
		ctx.restore();
	}
}
