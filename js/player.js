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
		this.standingPlatform = null;
	}

	update(keysPressed, canvasWidth, canvasHeight, platforms = []) {
		const movingLeft = keysPressed.has("ArrowLeft") || keysPressed.has("KeyA");
		const movingRight = keysPressed.has("ArrowRight") || keysPressed.has("KeyD");
		const jumpPressed = keysPressed.has("Space");
		const shouldJump = jumpPressed && !this.jumpWasPressed && this.isOnGround;

		this.jumpWasPressed = jumpPressed;

		if (this.standingPlatform) {
			this.x += this.standingPlatform.x - this.standingPlatform.previousX;
			this.y += this.standingPlatform.y - this.standingPlatform.previousY;
		}

		if (movingLeft && !movingRight) {
			this.x -= this.speed;
		} else if (movingRight && !movingLeft) {
			this.x += this.speed;
		}

		this.x = Math.max(0, Math.min(this.x, canvasWidth - this.width));

		if (shouldJump) {
			this.verticalVelocity = this.jumpStrength;
			this.isOnGround = false;
			this.standingPlatform = null;
		} else if (this.standingPlatform) {
			const platform = this.standingPlatform;
			const overlapsPlatform = this.x + this.width > platform.x && this.x < platform.x + platform.width;

			if (overlapsPlatform) {
				this.y = platform.y - this.height;
				this.verticalVelocity = 0;
				this.isOnGround = true;
				return;
			}

			this.standingPlatform = null;
			this.isOnGround = false;
		}

		const previousBottom = this.y + this.height;
		this.verticalVelocity += this.gravity;
		this.y += this.verticalVelocity;

		let landingPlatform = null;
		for (const platform of platforms) {
			const previousPlatformY = platform.previousY ?? platform.y;
			const platformVerticalSpeed = platform.y - previousPlatformY;
			const wasAbovePlatform = previousBottom <= previousPlatformY;
			const reachedPlatformTop = this.y + this.height >= platform.y;
			const overlapsPlatform = this.x + this.width > platform.x && this.x < platform.x + platform.width;
			const isMovingDownRelativeToPlatform = this.verticalVelocity >= platformVerticalSpeed;

			if (
				wasAbovePlatform &&
				reachedPlatformTop &&
				overlapsPlatform &&
				isMovingDownRelativeToPlatform &&
				(!landingPlatform || platform.y < landingPlatform.y)
			) {
				landingPlatform = platform;
			}
		}

		if (landingPlatform) {
			this.y = landingPlatform.y - this.height;
			this.verticalVelocity = 0;
			this.isOnGround = true;
			this.standingPlatform = landingPlatform;
			return;
		}

		const groundY = canvasHeight - this.height;
		if (this.y >= groundY) {
			this.y = groundY;
			this.verticalVelocity = 0;
			this.isOnGround = true;
			this.standingPlatform = null;
		} else {
			this.isOnGround = false;
			this.standingPlatform = null;
		}
	}

	draw(context) {
		context.fillStyle = this.color;
		context.fillRect(this.x, this.y, this.width, this.height);
	}
}
