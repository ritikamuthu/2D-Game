class Collectible {
	constructor(x, y, radius = 12) {
		this.x = x;
		this.y = y;
		this.radius = radius;
		this.collected = false;
	}

	update(player) {
		if (this.collected) {
			return;
		}

		const closestX = Math.max(player.x, Math.min(this.x, player.x + player.width));
		const closestY = Math.max(player.y, Math.min(this.y, player.y + player.height));
		const distanceX = this.x - closestX;
		const distanceY = this.y - closestY;

		if (distanceX * distanceX + distanceY * distanceY <= this.radius * this.radius) {
			this.collected = true;
		}
	}

	draw(ctx) {
		if (this.collected) {
			return;
		}

		ctx.save();
		ctx.shadowColor = "#ffd700";
		ctx.shadowBlur = 18;

		const goldGradient = ctx.createRadialGradient(
			this.x - this.radius / 3,
			this.y - this.radius / 3,
			1,
			this.x,
			this.y,
			this.radius
		);
		goldGradient.addColorStop(0, "#fff9b0");
		goldGradient.addColorStop(0.55, "#ffd700");
		goldGradient.addColorStop(1, "#ff9f1c");

		ctx.beginPath();
		ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
		ctx.fillStyle = goldGradient;
		ctx.fill();

		ctx.shadowBlur = 0;
		ctx.lineWidth = 2;
		ctx.strokeStyle = "#fff4a3";
		ctx.stroke();
		ctx.restore();
	}
}
