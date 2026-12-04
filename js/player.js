class Player {
	constructor() {
		this.x = 100;
		this.y = 450;
		this.width = 40;
		this.height = 50;
		this.color = "#00f5ff";
		this.speed = 5;
		this.verticalVelocity = 0;
		this.gravity = 0.5;
		this.jumpStrength = -12;
		this.isOnGround = false;
		this.jumpWasPressed = false;
	}

	update(keysPressed, canvasWidth, canvasHeight) {
		const movingLeft = keysPressed.has("ArrowLeft") || keysPressed.has("KeyA");
		const movingRight = keysPressed.has("ArrowRight") || keysPressed.has("KeyD");
		const jumpPressed = keysPressed.has("Space");

		if (movingLeft && !movingRight) {
			this.x -= this.speed;
		} else if (movingRight && !movingLeft) {
			this.x += this.speed;
		}

		this.x = Math.max(0, Math.min(this.x, canvasWidth - this.width));

		if (jumpPressed && !this.jumpWasPressed && this.isOnGround) {
			this.verticalVelocity = this.jumpStrength;
			this.isOnGround = false;
		}

		this.jumpWasPressed = jumpPressed;
		this.verticalVelocity += this.gravity;
		this.y += this.verticalVelocity;

		const groundY = canvasHeight - this.height;
		if (this.y >= groundY) {
			this.y = groundY;
			this.verticalVelocity = 0;
			this.isOnGround = true;
		}
	}

	draw(context) {
		context.fillStyle = this.color;
		context.fillRect(this.x, this.y, this.width, this.height);
	}
}
