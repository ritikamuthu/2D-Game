class Player {
	constructor() {
		this.x = 100;
		this.y = 450;
		this.width = 40;
		this.height = 50;
		this.color = "#00f5ff";
		this.speed = 5;
	}

	update(keysPressed, canvasWidth) {
		const movingLeft = keysPressed.has("ArrowLeft") || keysPressed.has("KeyA");
		const movingRight = keysPressed.has("ArrowRight") || keysPressed.has("KeyD");

		if (movingLeft && !movingRight) {
			this.x -= this.speed;
		} else if (movingRight && !movingLeft) {
			this.x += this.speed;
		}

		this.x = Math.max(0, Math.min(this.x, canvasWidth - this.width));
	}

	draw(context) {
		context.fillStyle = this.color;
		context.fillRect(this.x, this.y, this.width, this.height);
	}
}
