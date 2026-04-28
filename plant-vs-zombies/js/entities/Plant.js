import { Vector2 } from '../utils/Vector2.js';
import { CELL_WIDTH, CELL_HEIGHT, ANIMATION } from '../utils/Constants.js';

export class Plant {
    constructor(row, col, type) {
        this.row = row;
        this.col = col;
        this.type = type;
        this.position = new Vector2(
            col * CELL_WIDTH + CELL_WIDTH / 2,
            row * CELL_HEIGHT + CELL_HEIGHT / 2
        );
        this.health = 100;
        this.maxHealth = 100;
        this.width = CELL_WIDTH - 10;
        this.height = CELL_HEIGHT - 10;
        this.isAttacking = false;
        this.isDead = false;
        this.animTimer = 0;
        this.animFrame = 0;
        this.shakeTimer = 0;
        this.isShaking = false;
    }

    update(deltaTime) {
        this.animTimer += deltaTime;
        if (this.animTimer > 200) {
            this.animFrame = (this.animFrame + 1) % 2;
            this.animTimer = 0;
        }

        if (this.shakeTimer > 0) {
            this.shakeTimer -= deltaTime;
            this.isShaking = this.shakeTimer > 0;
        }
    }

    takeDamage(amount) {
        this.health -= amount;
        this.shakeTimer = ANIMATION.SHAKE_DURATION;
        if (this.health <= 0) {
            this.health = 0;
            this.isDead = true;
        }
    }

    getRect() {
        return {
            x: this.position.x - this.width / 2,
            y: this.position.y - this.height / 2,
            width: this.width,
            height: this.height
        };
    }

    draw(ctx) {
        ctx.save();
        if (this.isShaking) {
            const shakeOffset = Math.sin(this.shakeTimer * 0.5) * 3;
            ctx.translate(shakeOffset, 0);
        }
        this.drawImage(ctx);
        ctx.restore();
    }

    drawImage(ctx) {
        ctx.fillStyle = '#7ec850';
        ctx.fillRect(
            this.position.x - this.width / 2,
            this.position.y - this.height / 2,
            this.width,
            this.height
        );
    }

    drawHealthBar(ctx) {
        if (this.health < this.maxHealth) {
            const barWidth = this.width;
            const barHeight = 6;
            const x = this.position.x - barWidth / 2;
            const y = this.position.y - this.height / 2 - 10;

            ctx.fillStyle = '#333';
            ctx.fillRect(x, y, barWidth, barHeight);

            const healthPercent = this.health / this.maxHealth;
            ctx.fillStyle = healthPercent > 0.5 ? '#4caf50' : healthPercent > 0.25 ? '#ff9800' : '#f44336';
            ctx.fillRect(x, y, barWidth * healthPercent, barHeight);
        }
    }
}
