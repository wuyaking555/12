import { Vector2 } from '../utils/Vector2.js';
import { SUN_CONFIG, CELL_WIDTH, TOOLBAR_HEIGHT } from '../utils/Constants.js';

export class Sun {
    constructor(x, y, isFromSunflower = false) {
        this.position = new Vector2(x, y);
        this.targetY = y;
        this.startY = y - 100;
        this.isFromSunflower = isFromSunflower;
        this.amount = SUN_CONFIG.VALUE;
        this.width = 50;
        this.height = 50;
        this.isDead = false;
        this.lifetime = SUN_CONFIG.LIFETIME;
        this.timer = 0;
        this.rotation = 0;
        this.isCollected = false;
        this.collectTarget = null;
        this.fallSpeed = SUN_CONFIG.FALL_SPEED;
        this.isFalling = true;
        this.floatOffset = 0;
        this.floatSpeed = 0.05;
    }

    update(deltaTime) {
        this.timer += deltaTime;
        this.rotation += 0.02;
        this.floatOffset = Math.sin(this.timer * this.floatSpeed) * 5;

        if (this.isFalling) {
            this.position.y += this.fallSpeed;
            if (this.position.y >= this.targetY) {
                this.position.y = this.targetY;
                this.isFalling = false;
            }
        }

        if (this.isCollected && this.collectTarget) {
            const dx = this.collectTarget.x - this.position.x;
            const dy = this.collectTarget.y - this.position.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 10) {
                this.isDead = true;
            } else {
                this.position.x += dx * 0.15;
                this.position.y += dy * 0.15;
            }
        }

        if (!this.isFromSunflower && !this.isCollected && this.timer >= this.lifetime) {
            this.isDead = true;
        }
    }

    collect(targetX, targetY) {
        if (!this.isCollected) {
            this.isCollected = true;
            this.collectTarget = { x: targetX, y: targetY };
        }
    }

    getRect() {
        return {
            x: this.position.x - this.width / 2,
            y: this.position.y - this.height / 2 + this.floatOffset,
            width: this.width,
            height: this.height
        };
    }

    draw(ctx) {
        ctx.save();
        const drawY = this.position.y + this.floatOffset;

        ctx.translate(this.position.x, drawY);
        ctx.rotate(this.rotation);

        ctx.fillStyle = '#ffd54f';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffca28';
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff9c4';
        ctx.beginPath();
        ctx.arc(-5, -5, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ff8f00';
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(angle) * 18, Math.sin(angle) * 18);
            ctx.lineTo(Math.cos(angle) * 25, Math.sin(angle) * 25);
            ctx.stroke();
        }

        ctx.restore();

        if (this.isFromSunflower && !this.isCollected && !this.isFalling) {
            const alpha = 0.5 + Math.sin(this.timer * 0.01) * 0.3;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = '#ffcc00';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.arc(this.position.x, drawY, 30, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }
    }
}
